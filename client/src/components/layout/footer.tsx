import { Link } from "wouter";
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <>
      {/* Contact Section with Fox Tail Background */}
      <section className="relative bg-black overflow-hidden py-20">
        {/* Fox Tail Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute right-8 bottom-0 translate-y-1/4">
            <img 
              src="/fox-tail.png" 
              alt="" 
              className="h-[40vh] w-auto opacity-80 object-contain"
            />
          </div>
        </div>
        
        {/* Contact Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              If you're as passionate as we are about making a tangible impact, we should work together.
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get in touch and let's start a conversation.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-white">
                <Phone className="h-5 w-5 text-secondary" />
                <span data-testid="text-phone" className="text-lg">+44 7814607361</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <Mail className="h-5 w-5 text-secondary" />
                <span data-testid="text-email" className="text-lg">sfoux@cobblefox.co.uk</span>
              </div>
              <div className="flex items-start gap-3 text-white">
                <MapPin className="h-5 w-5 text-secondary mt-1" />
                <span data-testid="text-address" className="text-lg">
                  4 Sunny Close<br />
                  NW4 1RS, London
                </span>
              </div>
            </div>
            
            <Link href="/contact">
              <button 
                className="bg-secondary text-black font-semibold px-8 py-4 rounded-lg hover:bg-secondary/90 transition-colors"
                data-testid="button-contact-us"
              >
                Get In Touch
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-6 mb-4 md:mb-0">
              <span className="text-xl font-bold">Cobblefox</span>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="text-white/70 hover:text-white transition-colors"
                  data-testid="link-linkedin"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-white transition-colors"
                  data-testid="link-twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-white transition-colors"
                  data-testid="link-instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="text-center text-white/70">
              <p>&copy; 2025 Cobblefox. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
