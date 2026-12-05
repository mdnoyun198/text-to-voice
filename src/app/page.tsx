import Nvbar from "@/components/home/Nvbar";
import Features from "@/components/home/Features";
import Pricing from "@/components/home/Pricing";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <main className="flex flex-col gap-8">

      <Nvbar />
      <Features />
      <Pricing />
      <Footer />

    </main>

  );
}
