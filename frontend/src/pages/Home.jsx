import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-gray-50">

      <Navbar />

      <main>

        <Hero />

        <About />

        <Features />

      </main>

      <Footer />

    </div>
  );
}

export default Home;