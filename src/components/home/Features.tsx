import { Mic, SlidersHorizontal, Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";

// Features section
function Features() {
  return (
    <section id="features" className="w-full py-12 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="What you get"
          title="Everything you need to voice your next project"
          text="Write the script, shape the tone, download the audio. No studio, no recording gear."
        />

        <div className="flex flex-col gap-6 md:flex-row">
          <FeatureCard
            icon={<Mic className="size-5" />}
            title="Prompt-based generation"
            text="Paste a script or describe what you need and get natural speech back in seconds."
          />
          <FeatureCard
            icon={<SlidersHorizontal className="size-5" />}
            title="Tone, speed & pitch"
            text="Choose a natural, energetic or formal delivery and tune pace from 0.5x to 2.0x."
          />
          <FeatureCard
            icon={<Download className="size-5" />}
            title="Export anywhere"
            text="Download clean MP3 or WAV files ready for ads, tutorials and client deliveries."
          />
        </div>

      </div>
    </section>
  );
}

export default Features;