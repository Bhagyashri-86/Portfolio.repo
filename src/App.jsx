import Navbar from "./components/Navbar";
import Home from "./components/home";
import About from "./components/About";
// import Education from "./components/education";
// import Skills from "./components/skills";
import Experience from "./components/Experience";
import Projects from "./components/projects";
import Linkedin from "./components/Linkedin";
import Contact from "./components/contact";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      {/* <Education /> */}
      {/* <Skills /> */}
      <Experience />
      <Projects />
      <Linkedin />
      <Contact />
    </div>
  );
}

export default App;