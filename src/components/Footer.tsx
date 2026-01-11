import { Button } from "@/components/ui/button";
import { Cloud, Leaf, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* CTA Section */}
      <div className="py-16 border-b border-primary-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Making Farming Smarter for Thousands
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              FarmCast helps Zimbabwean farmers make data-driven decisions, reducing crop losses and maximizing yields through intelligent weather forecasting and personalized advisories.
            </p>
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 gap-2"
              onClick={() => navigate("/register")}
            >
              Request a Free Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <a href="/" className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-foreground/20">
                  <Cloud className="w-5 h-5 text-primary-foreground" />
                  <Leaf className="w-4 h-4 text-primary-foreground -ml-1" />
                </div>
                <span className="font-serif text-xl font-bold">FarmCast</span>
              </a>
              <p className="text-primary-foreground/70 text-sm">
                Weather-smart farming for Zimbabwe. Helping farmers make data-driven decisions.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/70 text-sm">
                <li>
                  <a href="#features" className="hover:text-primary-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-primary-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-primary-foreground/70 text-sm">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Farming Guides
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-primary-foreground transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Partner Program
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/70 text-sm">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-primary-foreground/70 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:support@farmcast.co.zw" className="hover:text-primary-foreground transition-colors">
                    support@farmcast.co.zw
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+263 77 123 4567</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Harare, Zimbabwe</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © 2024 FarmCast. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-primary-foreground/60">
              <span>Available in:</span>
              <span className="text-primary-foreground">English</span>
              <span>•</span>
              <span className="text-primary-foreground">Shona</span>
              <span>•</span>
              <span className="text-primary-foreground">Ndebele</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
