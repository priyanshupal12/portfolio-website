import { About, Connect, Experience, Footer, MobileConnectBar, Projects, Skills, System } from "@/components/Sections";
import { Header, Hero } from "@/components/Top";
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
        <Projects />
        <Skills />
        <Connect />
      </main>
      <Footer />
      <MobileConnectBar />
    </>
  );
}
