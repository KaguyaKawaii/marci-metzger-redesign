import Hero from './pages/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import Sponsor from './pages/Sponsor.jsx';
import About from './pages/About.jsx';
import GetItSold from './pages/GetItSold.jsx';
import PropertySearch from './pages/PropertySearch.jsx';
import Gallery from './pages/Gallery.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Listings from './pages/Listings.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Sponsor />
      <About />
      <GetItSold />
      <PropertySearch />
      <Listings />
      <Gallery />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;