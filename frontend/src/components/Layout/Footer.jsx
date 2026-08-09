// import React from "react";
// import {
//   Building2,
//   Mail,
//   Phone,
//   MapPin,
//   Facebook,
//   Twitter,
//   Linkedin,
// } from "lucide-react";

// export const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white mt-16">
//       <div className="max-w-7xl mx-auto px-4 py-12">
//         <div className="grid md:grid-cols-4 gap-8">
//           {/* Company Info */}
//           <div>
//             <div className="flex items-center gap-2 mb-4">
//               <Building2 className="w-8 h-8 text-orange-500" />
//               <h3 className="text-xl font-bold">BT Scaffolds</h3>
//             </div>
//             <p className="text-gray-400 text-sm mb-4">
//               Professional scaffolding solutions for residential and commercial
//               projects across Australia.
//             </p>
//             <div className="flex gap-3">
//               <a
//                 href="#"
//                 className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
//               >
//                 <Facebook className="w-4 h-4" />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
//               >
//                 <Twitter className="w-4 h-4" />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
//               >
//                 <Linkedin className="w-4 h-4" />
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="font-semibold mb-4">Quick Links</h4>
//             <ul className="space-y-2 text-sm text-gray-400">
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   About Us
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Services
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Portfolio
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="font-semibold mb-4">Services</h4>
//             <ul className="space-y-2 text-sm text-gray-400">
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Residential Scaffolding
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Commercial Scaffolding
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Industrial Scaffolding
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Emergency Services
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-orange-500 transition-colors">
//                   Equipment Hire
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h4 className="font-semibold mb-4">Contact Us</h4>
//             <ul className="space-y-3 text-sm text-gray-400">
//               <li className="flex items-start gap-2">
//                 <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
//                 <span>
//                   123 Scaffold Street
//                   <br />
//                   Sydney, NSW 2000
//                   <br />
//                   Australia
//                 </span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <Phone className="w-4 h-4 flex-shrink-0" />
//                 <a
//                   href="tel:0412345678"
//                   className="hover:text-orange-500 transition-colors"
//                 >
//                   04 1234 5678
//                 </a>
//               </li>
//               <li className="flex items-center gap-2">
//                 <Mail className="w-4 h-4 flex-shrink-0" />
//                 <a
//                   href="mailto:info@btscaffolds.com.au"
//                   className="hover:text-orange-500 transition-colors"
//                 >
//                   info@btscaffolds.com.au
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
//           <p className="text-sm text-gray-400">
//             © 2025 BT Scaffolds. All rights reserved.
//           </p>
//           <div className="flex gap-6 text-sm text-gray-400">
//             <a href="#" className="hover:text-orange-500 transition-colors">
//               Privacy Policy
//             </a>
//             <a href="#" className="hover:text-orange-500 transition-colors">
//               Terms of Service
//             </a>
//             <a href="#" className="hover:text-orange-500 transition-colors">
//               Cookie Policy
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <img
                src="/images/bt-footer-logo.png"
                alt="BT Scaffolds Logo"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Professional scaffolding solutions for residential and commercial
              projects across Australia.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Residential Scaffolding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Commercial Scaffolding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Industrial Scaffolding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Emergency Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Equipment Hire
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>
                  123 Scaffold Street
                  <br />
                  Sydney, NSW 2000
                  <br />
                  Australia
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a
                  href="tel:0412345678"
                  className="hover:text-orange-500 transition-colors"
                >
                  04 1234 5678
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a
                  href="mailto:info@btscaffolds.com.au"
                  className="hover:text-orange-500 transition-colors"
                >
                  info@btscaffolds.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2025 BT Scaffolds. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-orange-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
