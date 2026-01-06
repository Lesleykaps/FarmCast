import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Cloud, Leaf } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <Cloud className="w-5 h-5 text-primary-foreground" />
              <Leaf className="w-4 h-4 text-primary-foreground -ml-1" />
            </div>
            <span className="font-serif text-xl font-bold text-foreground">FarmCast</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#weather" className="text-muted-foreground hover:text-foreground transition-colors">
              Weather
            </a>
            <a href="#alerts" className="text-muted-foreground hover:text-foreground transition-colors">
              Alerts
            </a>
            <a href="#advisory" className="text-muted-foreground hover:text-foreground transition-colors">
              Advisory
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost">Log In</Button>
            <Button>Get Started Free</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#weather" className="text-muted-foreground hover:text-foreground transition-colors">
                Weather
              </a>
              <a href="#alerts" className="text-muted-foreground hover:text-foreground transition-colors">
                Alerts
              </a>
              <a href="#advisory" className="text-muted-foreground hover:text-foreground transition-colors">
                Advisory
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="ghost" className="justify-start">Log In</Button>
                <Button>Get Started Free</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
