import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Numbers } from "@/components/home/Numbers";
import { Principle } from "@/components/home/Principle";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Toolkit } from "@/components/home/Toolkit";
import { Workshop } from "@/components/home/Workshop";
import { getAllWork } from "@/lib/work";

export default async function HomePage() {
  const work = await getAllWork();

  return (
    <>
      <Hero />
      <Intro />
      <Principle />
      <Numbers />
      <SelectedWork items={work} />
      <Process />
      <Experience />
      <Toolkit />
      <Workshop />
      <Contact />
    </>
  );
}
