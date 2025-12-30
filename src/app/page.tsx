import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import MenuHighlights from '@/components/sections/menu-highlights';
import FullMenu from '@/components/sections/full-menu';
import Reviews from '@/components/sections/reviews';
import Gallery from '@/components/sections/gallery';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <MenuHighlights />
        <FullMenu />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
