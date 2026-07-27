import Image from "next/image";
import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackgroundRotator from "./BackgroundRotator";

export default function AuthPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-b from-[#F2F7FD] to-[#EDFFF0] from-48% to-100%">
      <Navbar />

      <div className="pointer-events-none absolute inset-x-0 top-[76px] bottom-0 overflow-hidden">
        <BackgroundRotator
          wrapperClassName="absolute inset-0"
          imageClassName="object-cover object-center"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 mx-auto hidden w-full max-w-[1440px] xl:block">
        {/* Hard-cropped above the hips (h-[470px] of the 586px-tall
            source) so the legs never render at all. bottom-0 puts the
            box's own bottom edge flush with the footer's bottom, so
            the footer's full height overlaps the lower torso and
            shows it through as a hint of green. */}
        <div className="absolute bottom-0 right-[-70px] h-[430px] w-[352px] overflow-hidden">
          <Image src="/images/auth-mascot.png" alt="" width={352} height={586} className="absolute top-0 h-auto w-[352px]" />
        </div>
      </div>

      <main className="relative grid flex-1 place-items-center overflow-y-auto px-4 py-12">
        {/* mx-auto centers the whole 1440 slot on the page; the inner
            xl:pr-[126px] then re-centers the card within that slot minus
            the mascot's reserved width, landing it at Figma's x:186
            (left) / x:1128 (right) offsets instead of dead-center. */}
        <div className="mx-auto flex w-full max-w-[1440px] justify-center xl:pr-[126px]">
          {children}
        </div>
      </main>
      <Footer variant="auth" />
    </div>
  );
}
