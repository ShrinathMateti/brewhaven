import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    // fake API delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      // reset form
      setForm({
        name: "",
        email: "",
        message: "",
      });

      // hide success after 3s
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header (same as yours) */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            Contact
          </p>

          <h2 className="mb-4 text-4xl font-bold text-stone-900 md:text-5xl">
            Visit Our Café
          </h2>

          <p className="mx-auto max-w-2xl text-stone-500">
            We’d love to welcome you. Drop by for a cup of freshly brewed coffee
            or simply say hello.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* INFO (unchanged - keep yours here) */}
          <div className="space-y-10">
            <div className="flex items-start gap-4 mt-4">
              <div className="rounded-full bg-amber-50 p-3">
                <FaMapMarkerAlt className="text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Location</h3>
                <p className="text-stone-500">123 Coffee Street, Maharashtra</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-amber-50 p-3">
                <FaPhoneAlt className="text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Phone</h3>
                <p className="text-stone-500">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-amber-50 p-3">
                <FaEnvelope className="text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Email</h3>
                <p className="text-stone-500">hello@brewhaven.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-amber-50 p-3">
                <FaClock className="text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Opening Hours</h3>
                <p className="text-stone-500">
                  Mon – Sun <br />
                  8:00 AM – 10:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
            <h3 className="mb-6 text-xl font-semibold text-stone-900">
              Send Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-stone-200 px-5 py-4 text-stone-900 outline-none transition focus:border-amber-500"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-stone-200 px-5 py-4 text-stone-900 outline-none transition focus:border-amber-500"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="2"
                placeholder="Your Message"
                className="w-full rounded-xl border border-stone-200 px-5 py-4 text-stone-900 outline-none transition focus:border-amber-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-amber-700 py-4 font-semibold text-white transition hover:bg-amber-800 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {/* SUCCESS MESSAGE */}
              {success && (
                <p className="text-center text-sm text-green-600">
                  ✅ Message sent successfully!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
