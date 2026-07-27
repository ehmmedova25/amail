import Image from "next/image";
import Link from "next/link";

const socialIcons = [
  { src: "/icons/social-instagram-1.svg", label: "Facebook" },
  { src: "/icons/social-instagram-2.svg", label: "Instagram" },
  { src: "/icons/social-youtube.svg", label: "YouTube" },
  { src: "/icons/social-linkedin.svg", label: "LinkedIn" },
];

type FooterProps = {
  /** "default": opaque white. "transparent": no background at all.
   * "auth": semi-transparent white bar, no version line, no "Haqqımızda"
   * link — matches Figma's auth-flow footer specifically. */
  variant?: "default" | "transparent" | "auth";
};

export default function Footer({ variant = "default" }: FooterProps) {
  return (
    <footer
      className={`relative w-full ${
        variant === "auth" ? "bg-white/55" : variant === "transparent" ? "" : "bg-white"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col flex-wrap items-center justify-center gap-4 px-6 py-4 md:h-[62px] md:flex-row md:justify-between md:px-20 md:py-0">
        <p className="text-left font-poppins text-sm text-text-primary">
          © 2026{" "}
          <a
            href="https://www.amail.az/"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            amail.az
          </a>
          . Bütün Hüquqlar qorunur!
          {variant !== "auth" && <br />}
          {variant !== "auth" && " Cari versiya: v1.1.0"}
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-9 gap-y-2">
          {variant !== "auth" && (
            <Link href="/haqqimizda" className="font-poppins text-sm text-text-primary">
              Haqqımızda
            </Link>
          )}
          <Link href="/istifade-sertleri" className="font-poppins text-sm text-text-primary">
            İstifadə şərtləri
          </Link>
          <Link href="/mexfilik-siyaseti" className="font-poppins text-sm text-text-primary">
            Məxfilik siyasəti
          </Link>
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-9">
          <span className="font-poppins text-sm text-text-primary">YER HOSTİNG layihəsi</span>
          <div className="flex items-center gap-3">
            {socialIcons.map(({ src, label }, i) => (
              <a key={`${label}-${i}`} href="#" aria-label={label}>
                <Image src={src} alt="" width={24} height={24} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
