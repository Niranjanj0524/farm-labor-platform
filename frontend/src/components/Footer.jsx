import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <h2 className="text-3xl font-bold">
              🌾 Farm Labor
            </h2>
            <p className="mt-5 text-green-100 leading-7">
              A smart platform that connects farmers with skilled
              agricultural laborers for harvesting, sowing,
              weeding, sugarcane cutting and more.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="hover:text-yellow-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-yellow-300"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-yellow-300"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>
          {/* Services */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              <li>✔ Farmer Registration</li>
              <li>✔ Labor Registration</li>
              <li>✔ Labor Booking</li>
              <li>✔ Attendance</li>
              <li>✔ Wage Management</li>
              <li>✔ Payment Tracking</li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaPhoneAlt />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope />
                <span>support@farmlabor.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt />
                <span>Pune, Maharashtra</span>
              </div>
            </div>
            {/* Social Icons */}
            <div className="flex gap-5 mt-8 text-2xl">
              <a href="#">
                <FaFacebook className="hover:text-blue-400 transition" />
              </a>
              <a href="#">
                <FaInstagram className="hover:text-pink-400 transition" />
              </a>
              <a href="#">
                <FaLinkedin className="hover:text-blue-300 transition" />
              </a>
              <a href="#">
                <FaGithub className="hover:text-gray-300 transition" />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-green-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">
          <p className="text-green-200 text-center">
            © 2026 Farm Labor Sharing & Booking Platform. All Rights Reserved.
          </p>
          <p className="text-green-200 mt-3 md:mt-0">
            Developed using MERN Stack
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;