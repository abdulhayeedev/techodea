"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ Use explicit hrefs so Portfolio routes to /portfolio
  const nav = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "/portfolio" }, // opens the page
    { label: "Contact", href: "#contact" },
  ] as const;

  const services = [
    {
      title: "Custom Web Apps",
      desc: "Enterprise-grade web applications built on Next.js, Node, and secure cloud architecture.",
    },
    {
      title: "AI & Automation",
      desc: "We build intelligent systems, chatbots, and workflow automation with OpenAI & LangChain.",
    },
    {
      title: "E-Commerce Platforms",
      desc: "Modern headless storefronts, real-time payments, and scalable operations.",
    },
    {
      title: "Mobile Development",
      desc: "Cross-platform iOS & Android apps using React Native and tailored APIs.",
    },
  ];

  return (
    <main className="bg-gradient-to-b from-[#000814] to-[#001D3D] min-h-screen text-white font-sans">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-lg bg-white/5 shadow-lg border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logo.png"
              alt="TechCodea Logo"
              width={200}
              height={100}
              className="object-contain drop-shadow-[0_0_6px_#FFD60A]"
              priority
            />
          </Link>
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-300 hover:text-[#FFD60A] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="#contact"
            className="hidden sm:inline-flex rounded-xl bg-[#FFD60A] px-5 py-2 text-black font-semibold hover:bg-yellow-400 transition"
          >
            Let’s Talk
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight"
        >
          Build. Launch. <span className="text-[#FFD60A]">Scale.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="mt-6 text-lg text-gray-300 max-w-2xl"
        >
          Empowering startups and enterprises with world-class engineering, design,
          and AI-driven innovation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            href="#services"
            className="rounded-xl bg-[#FFD60A] px-6 py-3 text-black font-medium shadow hover:bg-yellow-400 transition"
          >
            Explore Services
          </Link>
          <Link
            href="#contact"
            className="rounded-xl border border-white/30 px-6 py-3 text-white hover:bg-white/10 transition"
          >
            Contact Us
          </Link>
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-28 max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Our <span className="text-[#FFD60A]">Expertise</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFD60A]/50 hover:shadow-[0_0_20px_#FFD60A30] transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-[#FFD60A]">{s.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-28 border-t border-white/10 bg-[#000814]/40">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Who <span className="text-[#FFD60A]">We Are</span>
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Techodea is a UK-based engineering studio helping businesses transform
              their vision into scalable digital products. We combine technology,
              creativity, and AI to deliver results that matter.
            </p>
            <ul className="mt-6 space-y-2 text-gray-400">
              <li>• 10+ years of experience</li>
              <li>• End-to-end product development</li>
              <li>• AI & Cloud integration specialists</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-80 w-full rounded-3xl overflow-hidden shadow-lg"
          >
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"
              alt="Team working"
              fill
              className="object-cover opacity-90"
            />
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-28 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold"
        >
          Let’s <span className="text-[#FFD60A]">Work Together</span>
        </motion.h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          Have an idea or project in mind? Let’s collaborate and make it happen.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-10"
        >
          <Link
            href="mailto:alizafar@techodea.com"
            className="rounded-xl bg-[#FFD60A] text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-400 transition shadow"
          >
            alizafar@techodea.com
          </Link>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Techodea — All rights reserved.
      </footer>
    </main>
  );
}
