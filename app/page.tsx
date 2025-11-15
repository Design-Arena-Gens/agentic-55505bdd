import { NavBar } from '@/components/NavBar';
import { HeroSection } from '@/components/HeroSection';
import { VisionSection } from '@/components/VisionSection';
import { StrategicSection } from '@/components/StrategicSection';
import { MotionDepthSection } from '@/components/MotionDepthSection';
import { GuardianshipSection } from '@/components/GuardianshipSection';
import { OrderSection } from '@/components/OrderSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="page-shell">
      <NavBar />
      <main style={{ marginTop: '92px' }}>
        <HeroSection />
        <VisionSection />
        <StrategicSection />
        <MotionDepthSection />
        <GuardianshipSection />
        <OrderSection />
      </main>
      <Footer />
    </div>
  );
}
