import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { StorySection } from "@/components/sections/StorySection";

const stories = [
  {
    number: "01",
    eyebrow: "Get Started",
    title: "What level of hiker are you?",
    description:
      "Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide helps you choose routes based on your current experience and comfort level.",
    image: "/images/story-01.png",
    imageAlt: "A hand holding a compass in front of mountain ridges",
    reverse: false,
    ctaLabel: "Read more",
  },
  {
    number: "02",
    eyebrow: "Hiking Essentials",
    title: "Picking the right hiking gear",
    description:
      "Beginning hiking does not require complex equipment, but thoughtful essentials make every trip safer and more comfortable. Start with layered, moisture-friendly clothing and lightweight basics.",
    image: "/images/story-02.png",
    imageAlt: "A hiker with a backpack standing on a mountain lookout",
    reverse: true,
    ctaLabel: "Read more",
  },
  {
    number: "03",
    eyebrow: "Where you go is the key",
    title: "Understand your map and timing",
    description:
      "Before stepping onto the trail, review your guide, map, and route timing. Knowing key turns, landmarks, and fallback points helps you stay confident in changing mountain conditions.",
    image: "/images/story-03.png",
    imageAlt: "A lone hiker walking a narrow ridge trail above a lake",
    reverse: false,
    ctaLabel: "Read more",
  },
] as const;

export default function Home() {
  return (
    <div className="relative mx-auto flex w-full max-w-[var(--container-wide)] flex-1 flex-col overflow-x-clip bg-background text-foreground shadow-[var(--shadow-hero)]">
      <Header />
      <main>
        <Hero />
        <div className="relative z-10 bg-[image:var(--section-gradient)] pt-14 md:pt-20">
          {stories.map((story) => (
            <StorySection key={story.number} {...story} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
