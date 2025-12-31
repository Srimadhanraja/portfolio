import Header from "@/components/Header";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "Task Manager",
    category: "Full Stack",
    description: "A comprehensive task management application that helps users organize, track, and prioritize their daily tasks with an intuitive interface and real-time updates.",
    color: "bg-button-yellow",
    link: "https://task-manager-henna-xi.vercel.app/",
  },
  {
    title: "Course Hub",
    category: "Web Application",
    description: "An intelligent course finder platform that helps students discover and enroll in courses with advanced search and filtering capabilities.",
    color: "bg-button-coral",
    link: "https://course-hub1.netlify.app/",
  },
  {
    title: "Mobi Scan",
    category: "Mobile Security",
    description: "An intelligent offline mobile location recovery system that helps track and recover lost devices without requiring internet connectivity.",
    color: "bg-button-teal",
    link: "https://github.com/Srimadhanraja/Mobiscan-Intelligent-Mobile-Location-Recovery-System",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 px-6 md:px-12 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-12 animate-fade-in">
            Projects
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-delay-1">
            {projects.map((project, index) => (
              <article 
                key={project.title}
                className="group cursor-pointer hover-pulse"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => window.open(project.link, '_blank')}
              >
                <div className={`${project.color} aspect-square rounded-2xl mb-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:rotate-2 flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-6xl font-display font-bold text-foreground/20 transition-all duration-300 group-hover:scale-110">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>
                <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-muted-foreground transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{project.category}</p>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
