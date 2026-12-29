import Starfield from "./components/Starfield";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Journey from "./components/Journey";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <>
      <Starfield />

      <Navbar />

      <main>
        <Hero />
        <Projects />
        <About />
        <Expertise />
        <Journey />
        <Contact />
      </main>
    </>
  );
}

export default App;










