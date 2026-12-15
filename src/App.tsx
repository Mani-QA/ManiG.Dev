import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutMe } from "@/components/AboutMe";
import { Contributions } from "@/components/Contributions";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { LatestBlogPosts } from "@/components/LatestBlogPosts";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutMe />
        <Contributions />
        <ProjectsGrid />
        <LatestBlogPosts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
