import { Link } from "wouter";
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <>
      {/* Contact Section with Fox Tail Background */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden py-20">
        {/* Fox Tail Background */}
        <div className="absolute inset-0 flex items-center justify-end pr-10">
          <img 
            src="/fox-tail.png" 
            alt="" 
            className="h-full w-auto opacity-60 object-contain"
          />
        </div>
        
        {/* Contact Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Any Questions?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss how we can help elevate your crowdfunding campaign or brand to the next level.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-white/70 mb-2 uppercase tracking-wider">Phone</h3>
                <span data-testid="text-phone" className="text-lg text-white">+44 7814607361</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/70 mb-2 uppercase tracking-wider">Email</h3>
                <span data-testid="text-email" className="text-lg text-white">sfoux@cobblefox.co.uk</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/70 mb-2 uppercase tracking-wider">Website</h3>
                <span className="text-lg text-white">Coming Soon.</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/70 mb-2 uppercase tracking-wider">Address</h3>
                <span data-testid="text-address" className="text-lg text-white">
                  4 Sunny close<br />
                  NW4 1RS<br />
                  London
                </span>
              </div>
            </div>
            
            <Link href="/contact">
              <button 
                className="cobblefox-button"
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
