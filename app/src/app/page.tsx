import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { Audience } from '@/components/sections/home/Audience';
import { HomeFaq } from '@/components/sections/home/HomeFaq';
import { HomeHero } from '@/components/sections/home/HomeHero';
import { HowItWorks } from '@/components/sections/home/HowItWorks';
import { KeyFacts } from '@/components/sections/home/KeyFacts';
import { Reviews } from '@/components/sections/home/Reviews';
import { ServicesGrid } from '@/components/sections/home/ServicesGrid';
import { Switching } from '@/components/sections/home/Switching';
import { WhyUs } from '@/components/sections/home/WhyUs';
import { TeamSection } from '@/components/sections/TeamSection';

// The description is the layout's default.
export const metadata: Metadata = {
  title: { absolute: 'Van den Maagdenberg Administratie en Advies' },
};

export default function HomePage() {
  return (
    <main id='main'>
      <HomeHero />
      <KeyFacts />
      <ServicesGrid />
      <Audience />
      <TeamSection
        image={{
          src: '/images/aan-tafel.jpg',
          alt: 'Handen boven documenten op een tafel met laptops',
        }}
      />
      <HowItWorks />
      <Switching />
      <WhyUs />
      <Reviews />
      <HomeFaq />
      <ContactSection
        title='Even sparren over jouw situatie?'
        body='Laat je gegevens achter, dan bellen we je binnen één werkdag terug. Je zit nergens aan vast.'
      />
    </main>
  );
}
