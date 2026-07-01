import { content } from "@/data/content";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

// Each nav entry maps to its section component, rendered in nav order.
const SECTIONS: Record<string, React.ComponentType> = {
  home: Hero,
  about: About,
  skills: Skills,
  process: Process,
  work: Work,
  journey: Journey,
  contact: Contact,
};

export default function Home() {
  return (
    <>
      {content.nav.map((item) => {
        const Section = SECTIONS[item.sectionId];
        return Section ? <Section key={item.sectionId} /> : null;
      })}
    </>
  );
}
