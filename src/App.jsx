import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { portfolioData } from "./data/portfolioData";

// Main App component that renders the complete portfolio page.
function App() {
  const { profile, stats, socialLinks, skills, projects, experience, resumes } =
    portfolioData;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        <Hero profile={profile} stats={stats} socialLinks={socialLinks} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Experience experience={experience} />
        <Resume resumes={resumes} />
        <Contact profile={profile} socialLinks={socialLinks} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
