import { AskSection } from "@/components/ask-section";
import { Belief } from "@/components/belief";
import { Clients } from "@/components/clients";
import { Hero } from "@/components/hero";
import { Journal } from "@/components/journal";
import { Journey } from "@/components/journey";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Belief />
      <Journey />
      <AskSection />
      <Journal />
    </>
  );
}
