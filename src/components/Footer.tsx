import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link
            to="/"
            className="font-serif text-lg text-foreground tracking-tight"
          >
            FarmCast
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors duration-150">
              Features
            </a>
            <a href="#pricing" className="hover:text-foreground transition-colors duration-150">
              Pricing
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors duration-150">
              FAQ
            </a>
            <a href="mailto:support@farmcast.co.zw" className="hover:text-foreground transition-colors duration-150">
              Contact
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FarmCast
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
