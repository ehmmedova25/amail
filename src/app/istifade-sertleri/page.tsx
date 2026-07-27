import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function IstifadeSertleriPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center">
        <p className="font-open-sans text-text-secondary">Bu səhifə tezliklə əlavə olunacaq.</p>
      </main>
      <Footer />
    </div>
  );
}
