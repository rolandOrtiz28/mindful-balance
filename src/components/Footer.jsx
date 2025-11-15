import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
               <img
              src="/logo.png"
              alt="Mindful Balance Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
              </div>
              <span className="text-xl font-semibold">Hypnotherapy and Counseling</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Creating lasting emotional balance and freedom through evidence-based hypnotherapy and counseling.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/approach" className="text-muted-foreground hover:text-primary transition-colors">
                  My Approach
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-muted-foreground">
                <Mail className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-sm">Karitafischer@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3 text-muted-foreground">
                <Phone className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-sm">+85586761717</span>
              </li>
              <li className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-sm">Singapore & Cambodia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mindful Balance. All rights reserved. | Licensed Clinical Hypnotherapist & Senior Counselor
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Sessions available in English and Finnish | GDPR Compliant
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;