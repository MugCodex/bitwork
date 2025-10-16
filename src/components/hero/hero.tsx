import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  ChevronRight,
  CirclePlay,
  CloudCheckIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0082C9] text-white via-[#0082C9] to-[#1CAFFF]">
      <div className="max-w-(--breakpoint-xl) w-full mx-auto grid lg:grid-cols-2 gap-12 px-6 py-12 lg:py-0">
        <div className="my-auto">
          <h1 className="mt-6 max-w-[17ch] text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-tighter">
            BITWORK
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg">
            Backbone of Africas digital transformation
          </p>

          {/* some text and check icon */}
          <div className="flex flex-col gap-4 mt-8">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <p className="text-lg">Conveying Trust</p>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <p className="text-lg">Guiding users to explore solution</p>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <p className="text-lg">No data leaks to third parties</p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <Button
              size="lg"
              className=" text-base bg-white text-black hover:bg-blue-100"
            >
              Join the developer community{" "}
              <ChevronRight className="h-5! w-5!" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className=" text-base shadow-none bg-transparent hover:bg-blue-100"
            >
              <CloudCheckIcon className="h-5! w-5!" />
              Join the DEV community
            </Button>
            <Button
              size="lg"
              className=" text-base bg-white text-black hover:bg-blue-100"
            >
              Engage with upcoming initiatives
              <ChevronRight className="h-5! w-5!" />
            </Button>
          </div>
        </div>
        <div className="w-full aspect-video lg:aspect-auto lg:w-[1000px] lg:h-screen rounded-xl lg:rounded-none relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url(/hero.png)",
              backgroundPosition: "-100px center",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
