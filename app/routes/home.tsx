import type { Route } from "./+types/home";
import {
  Navigation,
  Hero,
  Services,
  About,
  Testimonials,
  Contact,
  Footer,
} from "~/components";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dr. García - Medicina Familiar y Atención Compasiva" },
    {
      name: "description",
      content:
        "El Dr. García ofrece medicina familiar integral con más de 15 años de experiencia. Agenda tu cita para medicina preventiva, manejo de enfermedades crónicas y más.",
    },
    {
      name: "keywords",
      content:
        "doctor, medicina familiar, salud, médico, Ciudad de México, medicina preventiva, consultorio médico",
    },
    {
      property: "og:title",
      content: "Dr. García - Medicina Familiar y Atención Compasiva",
    },
    {
      property: "og:description",
      content:
        "Atención médica compasiva que pone tu bienestar primero. Agenda tu cita hoy.",
    },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "es_MX" },
  ];
}

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
