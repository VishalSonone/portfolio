import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validate = () => {
    if (!form.name || !form.email || !form.message) {
      return "⚠ All fields are required.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return "⚠ Please enter a valid email address.";
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    // Build WhatsApp message
    const whatsappNumber = "919370669660"; // ⚡ your WhatsApp number with country code
    const text = `Hello, my name is ${form.name}.%0AEmail: ${form.email}%0A%0A${form.message}`;
    const url = `https://wa.me/${whatsappNumber}?text=${text}`;

    // Redirect to WhatsApp
    window.open(url, "_blank");

    // Reset form
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="min-h-screen flex items-center px-6 bg-white">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-primary tracking-tight"
        >
          Contact Me
        </motion.h2>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4 max-w-lg mx-auto text-left">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md"
          ></textarea>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-dark">
            Send via WhatsApp
          </button>
        </form>

        {/* Social Links */}
        <div className="mt-8 flex justify-center gap-6 text-2xl text-secondary">
          <a href="https://github.com/VishalSonone" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/vishalsonone/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
         
          <a href="https://wa.me/919370669660" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
        </div>
      </div>
    </section>
  );
}
