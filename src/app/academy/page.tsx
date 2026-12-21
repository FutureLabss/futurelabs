import type { Metadata } from "next";
import Footer from "@/app/components/Footer";
import LmsHeader from "@/app/components/LmsHeader";
import LmsHero from "../components/LmsHero";
import LmsMain from "../components/LmsMain";
export const metadata: Metadata = {
  title: "FutureLabs Academy | 10 Career-Ready Tech Courses",
  description:
    "Software Engineering, Machine Learning & AI, AI Automation, Cybersecurity, Data Analysis, Product Design and more. Learn the skills the future is hiring for.",
  alternates: { canonical: "https://futurelabs.ng/academy" },
};

export default function Academy() {
  return (
    <section>
      <header className="relative">
        <div className="flex items-center justify-center">
          <LmsHeader />
        </div>
        <LmsHero />
      </header>
      <main>
        <LmsMain />
      </main>
      <footer>
        <Footer />
      </footer>
    </section>
  );
}
