import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import VisionSection from '@/components/VisionSection';
import BentoGrid from '@/components/BentoGrid';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full relative bg-[#111111]">
      <Navbar />
      <Hero />
      <VisionSection />
      {/* You can add a dark wrapper around BentoGrid if you want it to revert to black */}
      <div className="bg-[#111111]">
         <BentoGrid />
      </div>
      <Footer />
    </main>
  );
}