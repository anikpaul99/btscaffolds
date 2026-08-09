import Header from "./components/Layout/Header";
import { Footer } from "./components/Layout/Footer";
import { MapContainer } from "./components/Map/MapContainer";
import { QuoteCalculator } from "./components/Quote/QuoteCalculator";

function App() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#EFEDED" }}
    >
      <Header />

      <main className="flex-grow">
        {/* Hero Section - "Get in touch" */}
        <div
          className="relative w-full py-24 md:py-32"
          style={{
            backgroundImage: "url('/images/get-in-touch.jpg')",
            backgroundPosition: "center top",
            backgroundSize: "cover",
            // backgroundAttachment: "fixed",
            backgroundAttachment: "no-repeat",
          }}
        >
          {/* Darker overlay for better text readability */}
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}></div>

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ textShadow: '2px 2px 12px rgba(0, 0, 0, 0.5)' }}>
              Get in touch
            </h1>
            <p className="text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed" style={{ textShadow: '1px 1px 6px rgba(0, 0, 0, 0.5)' }}>
              BT Scaffolds is a full-service aluminium scaffolding company, providing service to all kinds of tradesmen,
              down to the homeowner for all kinds of maintenance to existing houses, painting, recladding, reguttering
              and roofing, rendering and repairs, to building new houses. Reach out to us today.
            </p>
          </div>
        </div>

        {/* Quote Section */}
        <div className="w-full px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Left Side - Map (takes more space on larger screens) */}
            <div className="lg:col-span-2 min-h-[500px] md:min-h-[600px]">
              <MapContainer />
            </div>

            {/* Right Side - Quote Calculator */}
            <div className="lg:col-span-1">
              <QuoteCalculator />
            </div>
          </div>

          {/* Additional Info Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
              Why Choose BT Scaffolds?
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF792D]/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-8 h-8 text-[#FF792D]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-3">
                  Instant Quotes
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Get your price estimate immediately - no waiting, no back-and-forth
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF792D]/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-8 h-8 text-[#FF792D]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-3">
                  Accurate Pricing
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our calculator uses real industry rates and includes all costs
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF792D]/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-8 h-8 text-[#FF792D]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-3">
                  Fast Response
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We'll contact you by lunch to finalize your scaffold requirements
                </p>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-10">
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Visit Our Location
              </h4>
              <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.1234567890!2d153.0251!3d-27.4698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915a0b6c8c8c8b%3A0x1234567890abcdef!2s32%20Billabong%20St%2C%20Stafford%20QLD%204053%2C%20Australia!5e0!3m2!1sen!2sau!4v1234567890123!5m2!1sen!2sau"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BT Scaffolds Location"
                ></iframe>
              </div>
              <div className="mt-4 text-center">
                <p className="text-gray-700 font-medium mb-2">
                  📍 32 Billabong St, Stafford QLD 4053, Australia
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=32+Billabong+St,+Stafford+QLD+4053,+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-[#FF792D] hover:bg-[#FF6B1A] text-white rounded-lg font-semibold transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;