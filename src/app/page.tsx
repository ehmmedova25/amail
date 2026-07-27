import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { ArrowRightIcon } from "@/components/icons";
import CalendarWidget from "@/components/home/CalendarWidget";
import WeatherWidget from "@/components/home/WeatherWidget";
import NewsWidget from "@/components/home/NewsWidget";
import BackgroundRotator from "@/components/BackgroundRotator";

const FEATURES = [
  {
    icon: "/icons/feature-cloud.svg",
    iconWidth: 48,
    iconHeight: 36,
    title: "Amail Drive",
    description: "Amail Drive mobil və vebdə hər an yanınızdadır.",
  },
  {
    icon: "/icons/feature-security.svg",
    iconWidth: 38,
    iconHeight: 48,
    title: "Yüksək təhlükəsizlik",
    description:
      "Məlumatlarınız uçdan-uca şifrələmə və iki-faktorlu təsdiqləmə ilə qorunur.",
  },
  {
    icon: "/icons/feature-device.svg",
    iconWidth: 48,
    iconHeight: 43,
    title: "Müasir interfeys",
    description:
      "Hər cihazda mükəmməl görünən sürətli və intuitiv istifadəçi təcrübəsi.",
  },
];

export default function Home() {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-b from-[#F2F7FD] to-[#EDFFF0] from-48% to-100%">
      <div className="pointer-events-none absolute inset-x-0 top-[76px] bottom-0 overflow-hidden">
        <BackgroundRotator wrapperClassName="absolute inset-0" imageClassName="object-cover object-center" />
      </div>

      <Navbar />

      <main className="relative min-h-0 flex-1">
        {/* h-full here gives the row below a definite height (100% of
            main); h-[min(631px,100%)] on the row then caps it at the
            exact Figma height on tall screens while letting it shrink
            fluidly (no scroll, no JS) on short ones. */}
        <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center px-6 py-5 md:px-20">
          <div className="flex w-full flex-col gap-5 overflow-y-auto lg:h-[min(631px,100%)] lg:flex-row lg:overflow-visible">
            <div className="flex flex-1 flex-col gap-3 lg:min-h-0">
              <div className="relative overflow-hidden rounded-2xl border border-brand-green-light bg-white p-8 lg:min-h-0 lg:grow-[426] lg:basis-0">
                <div className="relative z-10 flex flex-col gap-6 lg:max-w-[409px]">
                  <div className="flex flex-col gap-6">
                    <h1 className="font-poppins text-[40px] leading-[1.5] font-semibold text-text-primary">
                      Azərbaycanın etibarlı e-poçt platforması
                    </h1>
                    <p className="font-open-sans text-base leading-[22px] text-text-primary">
                      Şəxsi və biznes yazışmalarınız üçün tam təhlükəsiz, milli
                      e-poçt xidməti. Amail ilə məlumatlarınız güvəndədir.
                    </p>
                  </div>
                  <Link href="/qeydiyyat/ad-soyad">
                    <Button
                      variant="filled"
                      rightIcon={<ArrowRightIcon />}
                      className="w-[210px] gap-4"
                    >
                      Qeydiyyat
                    </Button>
                  </Link>
                </div>
                <Image
                  src="/images/hero-illustration-v2.png"
                  alt="Amail platforması"
                  width={512}
                  height={342}
                  className="pointer-events-none absolute -right-9 top-[42px] hidden rounded-2xl object-cover lg:block"
                />
              </div>

              <div className="flex flex-col gap-5 sm:flex-row lg:min-h-0 lg:grow-[185] lg:basis-0">
                {FEATURES.map(({ icon, iconWidth, iconHeight, title, description }) => (
                  <div
                    key={title}
                    className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-brand-green-light bg-white px-5 py-4 text-center"
                  >
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-lg">
                      <Image src={icon} alt="" width={iconWidth} height={iconHeight} className="h-auto max-h-[30px] w-auto max-w-[30px]" />
                    </div>
                    <div className="flex w-full flex-col gap-1">
                      <p className="font-poppins text-sm font-medium leading-tight text-text-primary">
                        {title}
                      </p>
                      <p className="line-clamp-2 font-open-sans text-xs leading-4 text-text-muted">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex w-full flex-col gap-5 lg:min-h-0 lg:w-[413px]">
              <div className="flex gap-5 lg:min-h-0 lg:grow-[150] lg:basis-0">
                <WeatherWidget />
                <CalendarWidget />
              </div>
              <div className="flex flex-col lg:min-h-0 lg:grow-[461] lg:basis-0">
                <NewsWidget />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer variant="auth" />
    </div>
  );
}
