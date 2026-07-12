import Navbar from "@/components/ui/Navbar";
import ProjectsHero from "./components/Hero";
import ProjectList from "./components/Grid";
import Footer from "@/components/common/Footer";

export default function Projects() {
  return (
    <main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
      <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-4 sm:px-6 lg:px-[30px] lg:pt-6 bg-[#fcf9f8]">
        <Navbar />
      </div>
      <ProjectsHero />

      <ProjectList />
      <Footer />
    </main>
  );
}
