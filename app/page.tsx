import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Proof from '@/components/Proof';
import Footer from '@/components/Footer';

const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="min-h-[28rem]" />,
});
const Services = dynamic(() => import('@/components/Services'), {
  loading: () => <div className="min-h-[28rem]" />,
});
const Projects = dynamic(() => import('@/components/Projects'), {
  loading: () => <div className="min-h-[32rem]" />,
});
const Expect = dynamic(() => import('@/components/Expect'), {
  loading: () => <div className="min-h-[8rem]" />,
});
const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => <div className="min-h-[28rem]" />,
});

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Services />
        <Projects />
        <About />
        <Expect />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
