'use client';

import { useRouter } from 'next/navigation';
import { useId, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { buttonClass } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import {
  FORM_TEXT_DEFAULTS,
  fillTokens,
  toFieldRows,
  toSteps,
  type FormDefinition,
  type FormText,
} from '@/lib/form-fields';
import { Captcha, type CaptchaHandle, type FormCaptcha } from './Captcha';
import { FormField } from './fields';

type FormRendererProps = {
  form: FormDefinition;
  /** Shared copy from Formulierinstellingen: button fallbacks, progress, errors. */
  text?: FormText;
  /** Option to preselect in the dropdown that has it. */
  subject?: string;
  captcha?: FormCaptcha;
  /**
   * Values the surrounding page knows and the visitor does not type, such as
   * the page the form was submitted from. A hidden field picks them up by
   * `{{token}}`.
   */
  context?: Record<string, string>;
};

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Longer than the mail providers get (`lib/mail.ts`), with room for a slow upload. */
const SEND_TIMEOUT = 45_000;

const submitClass = buttonClass(
  'primary',
  'md',
  'w-full justify-center disabled:pointer-events-none disabled:opacity-60',
);

function SuccessPanel({ title, body }: { title?: string; body?: string }) {
  return (
    // Takes over the focus from the button that is gone, so it is read out and in view.
    <div role='status' tabIndex={-1} ref={(el) => el?.focus()} className='outline-none'>
      <span className='mb-5 grid size-14 place-items-center rounded-full bg-brand text-brand-fg'>
        <Icon name='check' size={28} strokeWidth={2.8} />
      </span>
      {title ? <h3 className='mb-1.5 text-[1.4rem] font-bold text-heading'>{title}</h3> : null}
      {body ? <p className='text-muted'>{body}</p> : null}
    </div>
  );
}

/**
 * Renders any Sanity `form` — one page of fields or several steps — and posts
 * the whole thing to /api/submit-form in one request. A form with a redirect
 * sends the visitor to that page afterwards instead of showing its
 * confirmation panel.
 *
 * Every step stays mounted (hidden steps keep their values in the FormData),
 * which is why the form carries `noValidate`: the browser would otherwise
 * refuse to submit over a required field it cannot focus. Validation is driven
 * per step instead — `reportValidity()` still shows the native message.
 */
export function FormRenderer({
  form,
  text = FORM_TEXT_DEFAULTS,
  subject,
  captcha,
  context,
}: FormRendererProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captchaRef = useRef<CaptchaHandle>(null);
  /** State only disables the button on the next render; this stops a second click before that. */
  const sending = useRef(false);
  // Not the form's own id: the same form can be on a page twice.
  const idPrefix = useId();

  const steps = toSteps(form);
  const total = steps.length;
  const isLastStep = step >= total - 1;

  function controlsOf(index: number): Control[] {
    const container = stepRefs.current[index];
    if (!container) return [];
    return Array.from(container.querySelectorAll<Control>('input, select, textarea'));
  }

  /** Silent check — safe to run on a step the user cannot see. */
  function stepIsValid(index: number) {
    return controlsOf(index).every((control) => control.checkValidity());
  }

  /** Focuses and explains the first problem on a step the user *can* see. */
  function reportStep(index: number) {
    const invalid = controlsOf(index).find((control) => !control.checkValidity());
    if (!invalid) return true;
    invalid.reportValidity();
    return false;
  }

  function goNext(event: MouseEvent<HTMLButtonElement>) {
    // This very button becomes the submit button on the last step. Its
    // activation behaviour is read after this handler runs, so without this the
    // step that setStep() just revealed is submitted by the same click — and
    // the visitor lands on step 2 staring at a native "fill in this field".
    event.preventDefault();
    if (reportStep(step)) setStep((current) => Math.min(current + 1, total - 1));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    // Should only ever be the current step, since you cannot walk past an
    // invalid one — but an earlier step is still recoverable: show it first,
    // because reportValidity() cannot open a bubble on a hidden field.
    const firstInvalid = steps.findIndex((_, index) => !stepIsValid(index));
    if (firstInvalid !== -1) {
      if (firstInvalid !== step) flushSync(() => setStep(firstInvalid));
      reportStep(firstInvalid);
      return;
    }

    const body = new FormData(event.currentTarget);
    body.set('formId', form.id);

    if (captcha) {
      const token = captchaRef.current?.token() ?? null;
      if (token === '') {
        setError(text.recaptchaPrompt);
        return;
      }
      // null: the widget never came up. Send anyway — the server lets it
      // through only if the provider is really down.
      if (token) body.set('captchaToken', token);
    }

    sending.current = true;
    setStatus('sending');
    setError(null);
    try {
      // Offline, no answer in time, or an answer that is not ours (a host's
      // own error page): the visitor gets the same message, not the browser's.
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(SEND_TIMEOUT),
      }).catch(() => undefined);
      const result = ((await response?.json().catch(() => undefined)) ?? {}) as {
        success?: boolean;
        message?: string;
      };
      if (!response) throw new Error(text.sendFailed);
      // 4xx messages are for the visitor ("Name is required"); 5xx ones name
      // server config and stay in the response and logs for whoever debugs it.
      if (response.status >= 500) {
        console.error(result.message);
        throw new Error(text.sendFailed);
      }
      if (!response.ok || !result.success) {
        throw new Error(result.message || text.sendFailed);
      }
      if (form.redirect) {
        // Stay on 'sending' so the button keeps its disabled state until the
        // new page takes over — a second submit would mail the same answers.
        if (form.redirect.internal) router.push(form.redirect.href);
        else window.location.assign(form.redirect.href);
        return;
      }
      setStatus('done');
    } catch (submitError) {
      // A token is single-use: clear it so a retry gets a fresh one.
      captchaRef.current?.reset();
      sending.current = false;
      setStatus('idle');
      setError(
        submitError instanceof Error ? submitError.message : text.sendFailed,
      );
    }
  }

  if (status === 'done') {
    return <SuccessPanel title={form.successTitle} body={form.successBody} />;
  }

  return (
    <>
      {form.showTitle && form.title ? (
        <h3 className='mb-1.5 text-[1.4rem] font-bold text-heading'>{form.title}</h3>
      ) : null}
      {form.intro ? <p className='mb-7 text-[15px] text-muted'>{form.intro}</p> : null}

      {total > 1 ? (
        <div className='mb-[26px] flex items-center gap-3.5'>
          <div className='h-1 flex-1 overflow-hidden rounded-pill bg-surface-alt'>
            <span
              className='block h-full rounded-pill bg-accent-strong transition-[width] duration-300'
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>
          <span className='text-[15px] whitespace-nowrap text-muted'>
            {fillTokens(text.stepCounter, { step: String(step + 1), total: String(total) })}
          </span>
        </div>
      ) : null}

      {/* `post` only matters before hydration: it keeps the answers out of the URL. */}
      <form method='post' onSubmit={onSubmit} noValidate>
        {steps.map((formStep, index) => (
          <div
            key={index}
            ref={(el) => {
              stepRefs.current[index] = el;
            }}
            hidden={index !== step}
          >
            {formStep.title ? <h3 className='mb-4 text-[1.15rem] font-bold text-heading'>{formStep.title}</h3> : null}

            {formStep.fields
              .filter((field) => field.type === 'hidden')
              .map((field) => (
                <input
                  key={field.name}
                  type='hidden'
                  name={field.name}
                  value={fillTokens(field.defaultValue ?? '', context)}
                />
              ))}

            {toFieldRows(formStep.fields).map((row) => {
              const key = row.map((field) => field.name).join('-');
              return row.length === 2 ? (
                <div
                  key={key}
                  className='grid sm:grid-cols-2 sm:gap-x-5'
                >
                  {row.map((field) => (
                    <FormField
                      key={field.name}
                      field={field}
                      idPrefix={idPrefix}
                      preselect={subject}
                      optionalText={text.optionalField}
                    />
                  ))}
                </div>
              ) : (
                <FormField
                  key={key}
                  field={row[0]}
                  idPrefix={idPrefix}
                  preselect={subject}
                  optionalText={text.optionalField}
                />
              );
            })}
          </div>
        ))}

        {/* Mounted on every step so the token survives Back/Next; it loads once the last step shows. */}
        {captcha ? <Captcha ref={captchaRef} {...captcha} hidden={!isLastStep} /> : null}

        {error ? (
          <p role='alert' className='mb-4 text-[15px] text-danger'>
            {error}
          </p>
        ) : null}

        {isLastStep ? (
          <button type='submit' disabled={status === 'sending'} className={submitClass}>
            {status === 'sending'
              ? text.sendingText
              : (form.submitButtonText ?? text.submitButtonText)}
            <Icon name='arrow' strokeWidth={2.4} />
          </button>
        ) : (
          <button type='button' onClick={goNext} className={submitClass}>
            {form.nextButtonText ?? text.nextButtonText}
            <Icon name='arrow' strokeWidth={2.4} />
          </button>
        )}

        {step > 0 ? (
          <button
            type='button'
            onClick={() => setStep((current) => Math.max(current - 1, 0))}
            className='mt-3.5 w-full py-2 text-[15px] font-semibold text-muted transition-colors hover:text-heading'
          >
            ← {form.backButtonText ?? text.backButtonText}
          </button>
        ) : null}

      </form>
    </>
  );
}
