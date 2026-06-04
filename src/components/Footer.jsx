import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaLocationDot,
} from "react-icons/fa6";
import { MdEmail, MdPhone } from "react-icons/md";
import { GiCoffeeCup } from "react-icons/gi";

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <GiCoffeeCup className="text-3xl text-amber-500" />
              <h3 className="text-2xl font-bold text-white">
                Brew Haven
              </h3>
            </div>

            <p className="leading-relaxed text-stone-400">
              Serving handcrafted coffee, fresh pastries, and memorable
              moments in a warm and welcoming atmosphere.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="transition hover:text-amber-400"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#menu"
                  className="transition hover:text-amber-400"
                >
                  Menu
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="transition hover:text-amber-400"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:text-amber-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-white">
              Contact
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaLocationDot className="mt-1 text-amber-500" />
                <span>India</span>
              </div>

              <div className="flex items-center gap-3">
                <MdPhone className="text-amber-500" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <MdEmail className="text-amber-500" />
                <span>hello@brewhaven.vercel.app</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-white">
              Follow Us
            </h4>

            <p className="mb-5 text-stone-400">
              Stay connected for new brews, events, and updates.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full bg-stone-800 p-3 transition hover:bg-amber-600"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="rounded-full bg-stone-800 p-3 transition hover:bg-amber-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="rounded-full bg-stone-800 p-3 transition hover:bg-amber-600"
              >
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-stone-800 pt-6 text-center text-sm text-stone-500">
          © {new Date().getFullYear()} Brew Haven. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;