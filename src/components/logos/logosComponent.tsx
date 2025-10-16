import {
  Logo01,
  Logo02,
  Logo03,
  Logo04,
  Logo05,
  Logo06,
  Logo07,
  Logo08,
} from "@/components/logos/logos";
import { Marquee } from "@/components/ui/marquee";

const LogoComponent = () => {
  return (
    <div className="overflow-hidden flex items-center justify-center px-6 py-12">
      <div className="max-w-screen-xl w-full space-y-8">
        <Marquee pauseOnHover className="[--duration:40s] [&_svg]:mx-10" fade>
          <Logo01 />
          <Logo02 />
          <Logo03 />
          <Logo04 />
          <Logo05 />
          <Logo06 />
          <Logo07 />
          <Logo08 />
        </Marquee>
      </div>
    </div>
  );
};

export default LogoComponent;
