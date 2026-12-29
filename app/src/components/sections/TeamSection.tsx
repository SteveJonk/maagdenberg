import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { DarkBand } from './DarkBand';

const PEOPLE = [
  {
    name: 'Silke Uijtdehaag',
    role: 'Administratie en klantcontact',
    body: 'Zorgt dat je boekhouding klopt en bijblijft. Bel Silke met vragen over facturen, btw of salarissen.',
  },
  {
    name: 'Marina van den Maagdenberg',
    role: 'Belasting en advies',
    body: 'Denkt mee over wat er fiscaal en financieel kan. Bel Marina over je aangifte, een investering of een volgende stap.',
  },
];

export function TeamSection({ image }: { image: { src: string; alt: string } }) {
  return (
    <DarkBand id='team' className='pt-32 pb-32'>
      <div className='grid items-center gap-14 lg:grid-cols-2 lg:gap-20'>
        <div className='reveal order-2 lg:order-1'>
          <Eyebrow accent>Silke en Marina</Eyebrow>
          <h2 className='mb-6 text-h2-lg'>Twee vaste gezichten achter je cijfers</h2>
          <p className='mb-6 text-[1.12rem] text-white/80'>
            Silke houdt de dagelijkse administratie op koers, Marina kijkt mee naar belastingen en
            de grotere beslissingen. Ze overleggen kort en direct, dus jij hoeft je verhaal maar één
            keer te vertellen.
          </p>
          <div className='mb-9 grid gap-4 sm:grid-cols-2'>
            {PEOPLE.map((person) => (
              <div key={person.name} className='rounded-3xl border border-white/15 p-6'>
                <p className='mb-1 text-[1.2rem] font-bold'>{person.name}</p>
                <p className='mb-3 text-[14.5px] font-semibold text-accent'>{person.role}</p>
                <p className='text-[15px] text-white/75'>{person.body}</p>
              </div>
            ))}
          </div>
          <p className='border-l-2 border-accent pl-5 text-[1.05rem] text-white/80 italic'>
            Administratie uit handen geven doe je pas als het klikt. Daarom stellen we onszelf
            liever eerst even voor.
          </p>
        </div>
        <div className='reveal order-1 [--d:.12s] lg:order-2'>
          <Photo {...image} className='aspect-[4/3.4] rounded-tl-[7rem] shadow-photo-dark' />
        </div>
      </div>
    </DarkBand>
  );
}
