import site from "@/data/site.json";
import Effects from "@/components/Effects.jsx";
import Navbar from "@/components/Navbar.jsx";
import Hero from "@/components/Hero.jsx";
import Marquee from "@/components/Marquee.jsx";
import About from "@/components/About.jsx";
import Experience from "@/components/Experience.jsx";
import Skills from "@/components/Skills.jsx";
import Work from "@/components/Work.jsx";
import Education from "@/components/Education.jsx";
import Contact from "@/components/Contact.jsx";
import Footer from "@/components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Effects />
      <Navbar nav={site.nav} />
      <main>
        <Hero hero={site.hero} />
        <Marquee items={site.marquee} />
        <About about={site.about} />
        <Experience experience={site.experience} />
        <Skills skills={site.skills} />
        <Work work={site.work} />
        <Education education={site.education} />
        <Contact contact={site.contact} />
      </main>
      <Footer footer={site.footer} nav={site.nav} />
    </>
  );
}
