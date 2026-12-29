import type { ReactNode } from 'react';
import { FormRenderer } from '@/components/form/FormRenderer';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { resolveFormText, toFormDefinition } from '@/lib/form-fields';
import { cn } from '@/lib/cn';
import { mailtoHref } from '@/lib/site';
import type { BlockProps } from '@/sanity/types';

function Detail({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className='flex items-start gap-4'>
      <span className='grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent'>
        <Icon name={icon} size={21} />
      </span>
      <span>
        <strong className='block font-semibold'>{title}</strong>
        {children}
      </span>
    </li>
  );
}

/** Only the public site key travels to the browser; the secret stays on the server. */
function resolveCaptcha(settings: BlockProps<'contactForm'>['settings']) {
  const provider = settings?.captchaProvider;
  if (provider !== 'recaptcha' && provider !== 'turnstile') return undefined;
  const siteKey = provider === 'recaptcha' ? settings?.recaptchaSiteKey : settings?.turnstileSiteKey;
  return siteKey ? { provider, siteKey } : undefined;
}

export function ContactForm({
  title,
  body,
  subject,
  form,
  settings,
  context: { index, page, path, site },
}: BlockProps<'contactForm'>) {
  const definition = toFormDefinition(form);
  const [street, ...city] = site.address;
  // Right after a page opener it slides up over that background.
  const afterHero = page.content?.[index - 1]?._type === 'pageHero';

  return (
    <section
      id='contact'
      className={afterHero ? 'relative -mt-10 pb-16 lg:pb-20' : 'pb-24 lg:pb-28'}
    >
      <Wrap>
        <div
          className={cn(
            'reveal-scale relative isolate grid overflow-hidden rounded-[2.5rem] bg-inverse',
            definition && 'lg:grid-cols-[1fr_.9fr]',
          )}
        >
          <Swirl
            width={320}
            className='bottom-[-70px] left-[-70px] z-0 rotate-[25deg] text-accent opacity-16'
          />
          <div className='relative z-2 p-10 text-inverse-fg lg:p-14'>
            <Eyebrow accent>Kennismaken</Eyebrow>
            <h2 className='mb-5 text-h2 text-[clamp(1.9rem,3.6vw,2.6rem)]!'>{title}</h2>
            <p className='mb-9 max-w-md text-lead text-white/80'>{body}</p>

            <ul className='space-y-5 text-[16px]'>
              <Detail icon='pin' title={street}>
                <span className='text-white/70'>{city.join(', ')}</span>
              </Detail>
              <Detail icon='phone' title={site.phone}>
                <a
                  href={mailtoHref(site.email)}
                  className='text-white/70 underline underline-offset-2 transition-colors hover:text-accent'
                >
                  {site.email}
                </a>
              </Detail>
              <Detail icon='clock' title={site.openingHours}>
                <span className='text-white/70'>{site.openingNote}</span>
              </Detail>
            </ul>
          </div>

          {definition ? (
            <div className='relative z-2 m-3 rounded-4xl bg-surface p-8 lg:my-3 lg:mr-3 lg:ml-0 lg:p-10'>
              <FormRenderer
                form={definition}
                text={resolveFormText(settings?.formText)}
                subject={subject ?? undefined}
                captcha={resolveCaptcha(settings)}
                // What a hidden `{{path}}` field is filled with, so the mail
                // says which page the form was sent from.
                context={{ path }}
              />
            </div>
          ) : null}
        </div>
      </Wrap>
    </section>
  );
}
