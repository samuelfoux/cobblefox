import { Link } from "wouter";
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">Cobblefox</h3>
            <p className="text-background/70 mb-4">
              Brand-focused marketing agency specializing in crowdfunding campaigns, D2C, and B2B branding.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <Link href="/services" className="hover:text-background transition-colors">
                  Crowdfunding Campaigns
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-background transition-colors">
                  D2C Branding
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-background transition-colors">
                  B2B Branding
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-background transition-colors">
                  Video Production
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <Link href="/about" className="hover:text-background transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-background transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span data-testid="text-phone">+44 7814607361</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span data-testid="text-email">sfoux@cobblefox.co.uk</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span data-testid="text-address">
                  4 Sunny Close<br />
                  NW4 1RS, London
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
          <p>&copy; 2025 Cobblefox. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
