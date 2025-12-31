import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Code, Database, GitBranch, Layout, Wrench, Lightbulb } from "lucide-react";

const Resume = () => {
  const skills = [
    { name: "HTML & CSS", icon: Layout, color: "from-slate-400 to-slate-500", shape: "rounded-3xl rotate-1" },
    { name: "JavaScript & React.js", icon: Code, color: "from-slate-400 to-slate-600", shape: "rounded-2xl -rotate-1" },
    { name: "Node.js & Express.js", icon: Code, color: "from-gray-400 to-gray-600", shape: "rounded-3xl rotate-2" },
    { name: "REST API Development", icon: Wrench, color: "from-slate-500 to-gray-600", shape: "rounded-2xl" },
    { name: "MongoDB & MySQL", icon: Database, color: "from-gray-500 to-slate-600", shape: "rounded-3xl -rotate-2" },
    { name: "Git & GitHub", icon: GitBranch, color: "from-slate-400 to-gray-500", shape: "rounded-2xl rotate-1" },
    { name: "Responsive Web Design", icon: Layout, color: "from-gray-400 to-slate-500", shape: "rounded-3xl -rotate-1" },
    { name: "Problem Solving & Debugging", icon: Lightbulb, color: "from-slate-500 to-gray-500", shape: "rounded-2xl rotate-2" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 px-6 md:px-12 lg:px-20 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-12 animate-fade-in">
            Profile
          </h1>
          
          <div className="space-y-12 animate-fade-in-delay-1">
            {/* About Me */}
            <section>
              <h2 className="text-2xl font-display font-semibold mb-6 pb-2 border-b border-border">
                A Bit About Me
              </h2>
              <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                  I am an Information Technology student with a strong interest in software development and problem-solving, enjoying work with programming, databases, and web technologies while continuously learning new tools to grow as a skilled IT professional.
                </p>
              </div>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-2xl font-display font-semibold mb-6 pb-2 border-b border-border">
                Education
              </h2>
              <div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="font-semibold text-lg">Bachelor of Information Technology</h3>
                  <span className="text-muted-foreground text-sm">2023 - 2027</span>
                </div>
                <p className="text-muted-foreground">Kongu Engineering College</p>
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-2xl font-display font-semibold mb-6 pb-2 border-b border-border">
                Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className={`group relative overflow-hidden ${skill.shape} p-3 bg-secondary/30 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:rotate-1 hover:shadow-md cursor-pointer`}
                      style={{ 
                        animationDelay: `${index * 0.1}s`,
                        animation: 'fadeIn 0.6s ease-out forwards'
                      }}
                    >
                      {/* Subtle gradient background on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                      
                      {/* Content */}
                      <div className="relative flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg bg-gradient-to-br ${skill.color} opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300`}>
                          <Icon size={16} className="text-white" />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Resume;
