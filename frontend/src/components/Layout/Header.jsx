import { useState } from "react";
import { Phone, MapPin, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 text-sm">
            <a href="tel:0478020990" className="flex items-center gap-2 hover:text-[#FF792D] transition-colors">
              <Phone className="w-4 h-4" />
              <span>0478 020 990</span>
            </a>
            <a 
              href="https://maps.google.com/?q=32+Billabong+St,+Stafford+QLD+4053" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#FF792D] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>32 Billabong St, Stafford QLD 4053</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src="/images/logo-for-nav.png"
                alt="BT Scaffolds Logo"
                className="h-10 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6 items-center">
              <a
                href="/"
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Home
              </a>
              <a
                href="/portfolio"
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Portfolio
              </a>
              <a
                href="/services"
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Services
              </a>
              <a 
                href="/quote" 
                className="text-[#FF792D] font-semibold border-b-2 border-[#FF792D] pb-1"
              >
                Contact us
              </a>
            </nav>

            {/* Desktop CTA Button */}
            <a
              href="tel:0478020990"
              className="hidden md:block px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-all"
            >
              Call 0478 020 990
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600 hover:text-gray-900 p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4 animate-in slide-in-from-top">
              <nav className="flex flex-col gap-4">
                <a
                  href="/"
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="/portfolio"
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Portfolio
                </a>
                <a
                  href="/services"
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a
                  href="/quote"
                  className="text-[#FF792D] font-semibold py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact us
                </a>
                <a
                  href="tel:0478020990"
                  className="mt-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-all text-center"
                >
                  Call 0478 020 990
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
