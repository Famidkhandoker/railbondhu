import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Promises from '../components/Promises.jsx';
import PopularRoutes from '../components/PopularRoutes.jsx';
import Departures from '../components/Departures.jsx';
import BeforeYouBoard from '../components/BeforeYouBoard.jsx';
import Payments from '../components/Payments.jsx';
import Faq from '../components/Faq.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Footer from '../components/Footer.jsx';

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Promises />
        <PopularRoutes />
        <Departures />
        <BeforeYouBoard />
        <Payments />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
