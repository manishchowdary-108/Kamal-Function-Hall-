import BrideGroom from './components/BrideGroom.jsx';
import Celebrations from './components/Celebrations.jsx';
import ContactStrip from './components/ContactStrip.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Inquiry from './components/Inquiry.jsx';
import Intro from './components/Intro.jsx';
import Marquee from './components/Marquee.jsx';
import QuoteBand from './components/QuoteBand.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Topline from './components/Topline.jsx';
import Welcome from './components/Welcome.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Topline />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Intro />
        <Welcome />
        <Celebrations />
        <BrideGroom />
        <QuoteBand />
        <Gallery />
        <Inquiry />
      </main>
      <ContactStrip />
      <Footer />
    </>
  );
}
