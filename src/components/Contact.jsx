

import React, { useState } from "react";
import emailjs from "emailjs-com";
import { HiOutlineMail } from "react-icons/hi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { staggerChildren: 0.2, when: "beforeChildren" }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Contact = () => {
  const [formData, setFormData] = useState({ from_name: "", from_email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceID = "service_ug46n17";
    const templateID = "template_hnc2mgu";
    const userID = "KAZk3MoC7gWNgh2X0";

    emailjs.sendForm(serviceID, templateID, e.target, userID)
      .then(() => {
        setSubmitted(true);
        setFormData({ from_name: "", from_email: "", message: "" });
        setTimeout(() => setSubmitted(false), 4000);
      })
      .catch((err) => {
        console.error(err);
        alert("Oops! Something went wrong. Please try again.");
      });
  };

  return (
    <section className="min-h-screen px-6 md:px-20 py-12 bg-white dark:bg-darkBg text-gray-900 dark:text-white transition-colors duration-500 flex flex-col md:flex-row md:gap-20 items-center max-w-6xl mx-auto">
      
      {/* Left side: Contact Info */}
      <motion.div
        className="flex flex-col gap-8 w-full md:w-1/3 text-center md:text-left p-6 rounded-xl bg-gray-50 dark:bg-zinc-900 shadow-md hover:shadow-cyan-400/40 dark:hover:shadow-pink-500/40 transition-all duration-500"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h1
          className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-500 to-pink-500 bg-clip-text text-transparent"
          variants={itemVariants}
        >
          Contact
        </motion.h1>

        <motion.p
          className="mb-6 text-lg text-gray-700 dark:text-gray-300"
          variants={itemVariants}
        >
          Feel free to drop me a message or connect on LinkedIn & GitHub!
        </motion.p>

        <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300">
          {[
            { href: "mailto:shaikmaheer713@gmail.com", icon: <HiOutlineMail className="text-3xl" />, label: "shaikmaheer713@gmail.com" },
            { href: "https://www.linkedin.com/in/shaik-maheer-66b8a5275/", icon: <FaLinkedinIn className="text-3xl" />, label: "linkedin.com/in/shaik-maheer-66b8a5275" },
            { href: "https://github.com/Shaik-Maheer", icon: <FaGithub className="text-3xl" />, label: "github.com/Shaik-Maheer" },
          ].map(({ href, icon, label }, idx) => (
            <motion.a
              key={idx}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-cyan-500 dark:hover:text-pink-500 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.1, rotate: 3 }}
              whileTap={{ scale: 0.95 }}
            >
              {icon}
              <span className="underline">{label}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Right side: Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="w-full md:w-2/3 bg-cyan-50 dark:bg-zinc-900 p-8 rounded-xl shadow-md flex flex-col gap-4 hover:shadow-cyan-400/40 dark:hover:shadow-pink-500/40 transition-all duration-500"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-2xl font-semibold mb-4 text-cyan-700 dark:text-pink-400"
          variants={itemVariants}
        >
          Send me a message
        </motion.h2>

        <motion.div variants={itemVariants}>
          <Label htmlFor="from_name">Your Name</Label>
          <Input
            id="from_name"
            name="from_name"
            type="text"
            placeholder="Your Name"
            value={formData.from_name}
            onChange={handleChange}
            required
            className="focus:ring-2 focus:ring-cyan-400 dark:focus:ring-pink-400 transition-all"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Label htmlFor="from_email">Your Email</Label>
          <Input
            id="from_email"
            name="from_email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.from_email}
            onChange={handleChange}
            required
            className="focus:ring-2 focus:ring-cyan-400 dark:focus:ring-pink-400 transition-all"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="focus:ring-2 focus:ring-cyan-400 dark:focus:ring-pink-400 transition-all"
          />
        </motion.div>

        <Button
          type="submit"
          disabled={!formData.from_name || !formData.from_email || !formData.message}
          className="mt-2 w-full bg-gradient-to-r from-cyan-500 to-pink-500 text-white hover:scale-105 transition-transform duration-300"
        >
          Send Message
        </Button>

        {submitted && (
          <motion.p
            className="mt-4 text-center text-green-600 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            ✅ Thank you! Your message has been sent.
          </motion.p>
        )}
      </motion.form>
    </section>
  );
};

export default Contact;
