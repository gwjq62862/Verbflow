import Navbar from "@/components/navbar/Navbar";
import Features from "@/components/section/Feature";
import Hero from "@/components/section/Hero";


export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/10">
      <Navbar />
      <Hero />
  <Features/>
    </div>
  );
}
