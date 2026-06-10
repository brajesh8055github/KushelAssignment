import {
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div>
            <h2
              style={{
                fontFamily: "Karantina, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(28px, 5vw, 37.05px)",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "uppercase",
                color: "#180F4F",
              }}
            >
              Customizer
            </h2>
            <p
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 500,
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#180F4F",
              }}
            >
              Get tips, new features & exclusive deals
            </p>
          </div>

          {/* Company */}
          <div>
            <h3
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#180F4F",
              }}
            >
              Company
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>
                <a
                  href="#"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 2vw, 16px)",
                    lineHeight: "34px",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                    textDecoration: "none",
                  }}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 2vw, 16px)",
                    lineHeight: "34px",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                    textDecoration: "none",
                  }}
                >
                  Showcase
                </a>
              </li>
              <li>
                <a
                  href="#"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 2vw, 16px)",
                    lineHeight: "34px",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                    textDecoration: "none",
                  }}
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 2vw, 16px)",
                    lineHeight: "34px",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                    textDecoration: "none",
                  }}
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 2vw, 16px)",
                    lineHeight: "34px",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                    textDecoration: "none",
                  }}
                >
                  Become a Partner
                </a>
              </li>
            </ul>
          </div>

          {/* Customizer */}
          <div>
            <h3
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#180F4F",
              }}
            >Customizer</h3>

            <ul
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "34px",
                letterSpacing: "0px",
                fontStyle: "normal",
              }}
            >
              <li>Bakery</li>
              <li>Fashion & Apparel</li>
              <li>Jewelry & Accessories</li>
              <li>Gifting & Occasion-Based</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#180F4F",
              }}
            >Contact Us</h3>

            <div className="space-y-4 text-gray-600">
              <div className="flex items-center gap-3">
                <FaPhoneAlt />
                <span>1-800-259-3265</span>
              </div>

              <div className="flex items-center gap-3">
                <MdEmail />
                <span>support@kds.com</span>
              </div>
            </div>

            <div className="mt-8"><h3
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#180F4F",
              }}
            >Social</h3>

              <div className="flex gap-4 text-xl">
                <FaInstagram className="text-pink-500 cursor-pointer" />
                <FaTwitter className="text-sky-500 cursor-pointer" />
                <FaFacebook className="text-blue-600 cursor-pointer" />
                <FaLinkedin className="text-blue-700 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t mt-12 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
            <p>Privacy policy</p>
            <p>© 2025 Customizer. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}