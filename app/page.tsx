import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PartnerSection from '@/components/site/PartnerSection';
import Hero from '@/components/home/Hero';
import Manifesto from '@/components/home/Manifesto';
import TeamBanner from '@/components/home/TeamBanner';
import Crowd from '@/components/home/Crowd';
import Machines from '@/components/home/Machines';
import Knockouts from '@/components/home/Knockouts';
import Album from '@/components/home/Album';
import Honours from '@/components/home/Honours';
import SeasonReel from '@/components/home/SeasonReel';
import Crew from '@/components/home/Crew';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <TeamBanner />
        <Crowd />
        <Machines />
        <Knockouts />
        <Album />
        <Honours />
        <SeasonReel />
        <Crew />
        <PartnerSection />
      </main>
      <Footer />
    </>
  );
}
