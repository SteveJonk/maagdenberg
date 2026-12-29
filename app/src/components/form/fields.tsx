import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { FormFieldDefinition } from '@/lib/form-fields';

const labelClass = 'mb-2 block text-[15px] font-semibold text-heading';
const controlClass =
  'w-full rounded-2xl border-2 border-surface-alt bg-surface px-4 py-3 text-[17px] transition focus:border-accent-strong focus:ring-4 focus:ring-accent-strong/15 focus:outline-none';
const checkClass = 'size-5 shrink-0 cursor-pointer accent-accent-strong';

/** Lets the browser fill in what it knows; the field names are the editor's. */
function autoComplete({ type, name }: FormFieldDefinition) {
  if (type === 'email' || type === 'tel' || type === 'url') return type;
  return /^(naam|name)$/i.test(name) ? 'name' : undefined;
}

/** Turns `[label](href)` in editor copy into a real link. */
export function linkify(text: string): ReactNode {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/g);
  if (parts.length === 1) return text;

  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(parts[i]);
    if (parts[i + 1]) {
      nodes.push(
        <Link
          key={i}
          href={parts[i + 2]}
          className='text-accent-strong underline underline-offset-[3px]'
        >
          {parts[i + 1]}
        </Link>,
      );
    }
  }
  return nodes;
}

type FormFieldProps = {
  field: FormFieldDefinition;
  idPrefix: string;
  /** Selected from the start when this dropdown has it as an option. */
  preselect?: string;
  /** Shown behind the label of a field that may stay empty. */
  optionalText: string;
};

export function FormField({ field, idPrefix, preselect, optionalText }: FormFieldProps) {
  const id = `${idPrefix}-${field.name}`;

  // Hidden fields are drawn by the renderer itself: it is the only place that
  // knows the page context their value is filled from.
  if (field.type === 'hidden') return null;

  // Checkboxes carry their own label per option, so they skip the field label.
  if (field.type === 'checkbox') {
    return (
      <div className='mb-5 space-y-3 last:mb-7'>
        {(field.checkboxOptions ?? []).map((option, index) => (
          <div key={option} className='flex items-start gap-3'>
            <input
              type='checkbox'
              id={`${id}-${index}`}
              name={field.name}
              value={option}
              required={field.isRequired}
              className={cn(checkClass, 'mt-0.5')}
            />
            <label htmlFor={`${id}-${index}`} className='cursor-pointer text-[15px] text-muted'>
              {linkify(option)}
            </label>
          </div>
        ))}
      </div>
    );
  }

  const label = (
    <>
      {field.label}
      {field.isRequired || field.type === 'select' ? null : (
        <span className='font-normal text-muted'> ({optionalText})</span>
      )}
    </>
  );

  if (field.type === 'radio') {
    return (
      <fieldset className='mb-5 last:mb-7'>
        <legend className={labelClass}>{label}</legend>
        <div className='flex flex-wrap gap-x-6 gap-y-2.5'>
          {(field.radioOptions ?? []).map((option) => (
            <label key={option} className='flex cursor-pointer items-center gap-2.5 text-muted'>
              <input
                type='radio'
                name={field.name}
                value={option}
                required={field.isRequired}
                className={checkClass}
              />
              {option}
            </label>
          ))}
        </div>
        {field.helpText ? (
          <p className='mt-2 text-[14px] text-muted'>{linkify(field.helpText)}</p>
        ) : null}
      </fieldset>
    );
  }

  return (
    <div className='mb-5 last:mb-7'>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      {field.type === 'textarea' ? (
        <textarea
          id={id}
          name={field.name}
          rows={3}
          required={field.isRequired}
          placeholder={field.placeholder}
          className={controlClass}
        />
      ) : field.type === 'select' ? (
        <select
          id={id}
          name={field.name}
          required={field.isRequired}
          // Without a match or placeholder the browser picks the first option.
          // With a placeholder the empty option is the initial value, so a
          // required dropdown actually blocks submitting.
          defaultValue={
            preselect && field.selectOptions?.includes(preselect)
              ? preselect
              : field.placeholder
                ? ''
                : undefined
          }
          className={cn(controlClass, 'min-h-[54px]')}
        >
          {field.placeholder ? <option value=''>{field.placeholder}</option> : null}
          {(field.selectOptions ?? []).map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          type={field.type}
          id={id}
          name={field.name}
          autoComplete={autoComplete(field)}
          required={field.isRequired}
          placeholder={field.placeholder}
          className={cn(controlClass, 'min-h-[54px]')}
        />
      )}

      {field.helpText ? (
        <p className='mt-2 text-[14px] text-muted'>{linkify(field.helpText)}</p>
      ) : null}
    </div>
  );
}
