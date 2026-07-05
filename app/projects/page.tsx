import Navbar from "@/components/common/Navbar";
import ProjectsHero from "@/sections/Projects/Hero";

import ProjectList from "@/sections/Projects/Grid";
import Footer from "@/components/common/Footer";

export default function ProjectsPage() {
  return (
    <main className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
        <Navbar />
      </div>
      <ProjectsHero />

      <ProjectList />
      <Footer />
    </main>
  );
}
