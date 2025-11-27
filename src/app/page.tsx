// app/page.tsx (Updated Classes)
import Navbar from "@/components/Navbar";
import ThemeStyles from "@/components/ThemeStyles";

export default function Home() {
  return (
    <div className="p-8 mt-16 text-body-color font-body">
      {" "}
      {/* Set default font/color */}
      <ThemeStyles />
      <Navbar />
      <header className="mb-8">
        <h1 className="text-5xl font-heading text-primary">
          Bare-bone Portfolio Skeleton
        </h1>
        <p className="mt-2">
          Responsive design with glassmorphism and neon accents. Theme color can
          be switched.
        </p>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Project One", "Project Two", "Project Three"].map((title) => (
          <div
            key={title}
            // Use card-bg class that uses the dynamic CSS variables
            className="p-6 rounded-xl card-bg backdrop-blur-xl border border-primary/30 transition-all duration-300 hover:shadow-2xl hover:border-primary/50"
          >
            <h2 className="text-2xl font-title text-primary mb-2">{title}</h2>
            <p className="text-body-color">
              A sample project card showcasing the {title.toLowerCase()}{" "}
              details. The text and border change color with the theme
              selection.
            </p>
            <button className="mt-4 px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/40 transition duration-300">
              View Project
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
