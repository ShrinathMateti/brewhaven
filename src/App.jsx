import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ScrollToTop";
import SteamLoader from "./components/SteamLoader";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SteamLoader />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Gallery />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;