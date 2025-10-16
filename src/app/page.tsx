import HeroSection from "@/components/hero/hero";
import Navbar from "@/components/navbar/navbar";
import Partners from "@/components/partners/testimonial-05";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Partners />
      <div className="flex justify-center items-center my-5">
        <Button className="p-7 text-base bg-gradient-to-l from-[#0082C9] to-[#1CAAFF] text-white hover:opacity-90">
          Learn More <ChevronRight className="h-5! w-5!" />
        </Button>
      </div>
    </>
  );
}
