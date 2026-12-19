import { About, Connect, Experience, Footer, MobileConnectBar, Projects, Skills, System } from "@/components/Sections";
import { Header, Hero } from "@/components/Top";
import { showProjects } from "@/data/profile";
import { WorldReach } from "@/components/WorldReach";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <System />
        <WorldReach />
        <About />
        <Experience />
        {showProjects && <Projects />}
        <Skills />
        <Connect />
      </main>
      <Footer />
      <MobileConnectBar />
    </>
  );
}
