import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WhatsAppFloat from "@/components/WhatsappFloat";
import { getAllProjects } from "./actions";

export default async function Home() {
  const res = await getAllProjects(3); // ensure `getAllProjects` can run on server (no browser-only code)
  const initialProjects = res?.success === false ? [] : res?.data ?? [];

  return (
    <div>
      <WhatsAppFloat />
      <Hero />
      <About />
      <Services />
      <Projects initialProjects={initialProjects} />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
