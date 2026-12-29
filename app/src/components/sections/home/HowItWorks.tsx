import { Eyebrow } from '@/components/ui/Eyebrow';
import { StepNumber } from '@/components/ui/StepNumber';
import { Wrap } from '@/components/ui/Wrap';

const STEPS = [
  {
    title: 'Kennismaken',
    body: 'Een half uur, vrijblijvend, bij ons op kantoor of digitaal. We horen wat je doet en waar je tegenaan loopt.',
  },
  {
    title: 'Een voorstel op maat',
    body: 'Je krijgt zwart op wit wat we doen en wat het kost. Een vaste prijs per maand, zodat je nooit voor verrassingen staat.',
  },
  {
    title: 'Wij nemen het over',
    body: 'Wij regelen het verder. Jij krijgt op vaste momenten een duidelijk overzicht en weet precies hoe je ervoor staat.',
  },
];

export function HowItWorks() {
  return (
    <section id='werkwijze' className='py-24 lg:py-28'>
      <Wrap>
        <div className='reveal mb-14 max-w-2xl'>
          <Eyebrow>Zo werkt het</Eyebrow>
          <h2 className='mb-5 text-h2-lg text-heading'>In drie stappen uit je administratie</h2>
        </div>

        <div className='stagger grid gap-6 md:grid-cols-3'>
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className='relative rounded-[1.75rem] border-2 border-surface-alt bg-surface p-8 transition-colors duration-300 hover:border-brand'
            >
              <StepNumber className='absolute -top-5 left-8 shadow-step'>{index + 1}</StepNumber>
              <h3 className='mt-4 mb-3 text-[1.3rem] font-bold text-heading'>{step.title}</h3>
              <p className='text-muted'>{step.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
