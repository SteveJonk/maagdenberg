import { Eyebrow } from '@/components/ui/Eyebrow';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';

const GROUPS = [
  { title: "Zzp'ers", body: 'Eén aanspreekpunt voor je aangifte en je administratie.' },
  { title: 'Mkb met personeel', body: 'Van loonadministratie tot de jaarrekening.' },
  { title: 'Starters', body: 'We zetten het samen op, zodat je goed begint.' },
  { title: 'Vastgoedinvesteerders', body: 'Fiscaal advies dat op vastgoed is toegesneden.' },
];

export function Audience() {
  return (
    <section id='voor-wie' className='pb-24 lg:pb-28'>
      <Wrap>
        <div className='reveal-scale relative isolate overflow-hidden rounded-4xl bg-accent-soft p-10 lg:rounded-[2.5rem] lg:p-14'>
          <Swirl
            width={340}
            className='right-[-70px] bottom-[-80px] z-0 hidden rotate-[200deg] text-inverse opacity-7 sm:block'
          />
          <div className='relative z-2 grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14'>
            <div>
              <Eyebrow>Voor wie</Eyebrow>
              <h2 className='text-h2 text-[clamp(1.8rem,3.4vw,2.6rem)]! text-heading'>
                Van net begonnen tot flink gegroeid
              </h2>
            </div>
            <div className='stagger grid gap-4 sm:grid-cols-2'>
              {GROUPS.map((group) => (
                <div key={group.title} className='rounded-2xl bg-surface px-6 py-5'>
                  <p className='mb-1 text-[1.1rem] font-bold text-heading'>{group.title}</p>
                  <p className='text-[15.5px] text-muted'>{group.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
