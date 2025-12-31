import { Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-border py-8 px-6 md:px-12 lg:px-20 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <div>
          <h4 className="font-semibold text-sm mb-2">Phone</h4>
          <a href="tel:9944258209" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
            9944258209
          </a>
        </div>
        
        <div>
          <h4 className="font-semibold text-sm mb-2">Email</h4>
          <a 
            href="mailto:srimadhanraja2208@gmail.com" 
            className="text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            srimadhanraja2208@gmail.com
          </a>
        </div>
        
        <div>
          <h4 className="font-semibold text-sm mb-2">Social</h4>
          <div className="flex gap-4">
            <a 
              href="https://www.linkedin.com/in/srimadhanraja-a-456b1a384/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-muted-foreground transition-all duration-500 hover:rotate-[360deg] inline-block"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://github.com/Srimadhanraja" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-muted-foreground transition-all duration-500 hover:rotate-[360deg] inline-block"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
        
        <div className="sm:col-span-2 lg:col-span-1 text-left lg:text-right">
          <p className="text-muted-foreground text-sm">© 2025 by madhan</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
