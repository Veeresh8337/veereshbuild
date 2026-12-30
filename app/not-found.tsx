import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-black text-white flex items-center justify-center px-6 pt-32 pb-24">
        <div className="max-w-xl text-center flex flex-col items-center gap-6">
          <span className="px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-[#ff9466] text-xs font-bold uppercase tracking-widest">
            404 — Page Not Found
          </span>
          <h1 className="text-4xl md:text-6xl font-bold font-machina tracking-tight text-white">
            This route does not exist.
          </h1>
          <p className="text-zinc-300 text-base leading-relaxed">
            The page you requested may have been moved or removed. You can return to the studio homepage, browse our case studies, or request a discovery call.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/projects"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold transition-colors"
            >
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
