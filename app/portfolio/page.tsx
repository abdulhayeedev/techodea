"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Portfolio() {
  const projects = [
  {
    title: "AI Support Copilot",
    subtitle: "GenAI • RAG • LangChain",
    desc:
      "We built an AI-powered customer support copilot that reduced average response time by 40%. Integrated retrieval-augmented generation, live search, and context-aware automation.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "E-Commerce Replatform",
    subtitle: "Headless • Stripe • Next.js",
    desc:
      "Migrated a retail brand from WooCommerce to a custom headless Next.js solution with dynamic pricing, real-time inventory sync, and lightning-fast storefront performance.",
    image:
      "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Analytics SaaS Dashboard",
    subtitle: "B2B • Postgres • Tailwind • Vercel",
    desc:
      "Designed and implemented a multi-tenant SaaS analytics platform with granular role-based access and interactive data visualization powered by D3.js.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1600&auto=format&fit=crop",
  },
];



  return (
    <main className="bg-gradient-to-b from-[#000814] to-[#001D3D] text-white min-h-screen">
      {/* HEADER */}
      <section className="text-center pt-40 pb-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-extrabold tracking-tight"
        >
          Our <span className="text-[#FFD60A]">Work</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="mt-6 text-gray-300 max-w-2xl mx-auto"
        >
          A glimpse into the products we’ve engineered — from AI copilots to
          enterprise SaaS dashboards. Each project tells a story of innovation,
          precision, and measurable impact.
        </motion.p>
      </section>

      {/* PROJECT SECTIONS */}
      {projects.map((p, i) => (
        <section
          key={p.title}
          className={`py-28 border-t border-white/10 ${
            i % 2 === 0 ? "bg-[#000814]/40" : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center px-6">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-3 text-[#FFD60A]">
                {p.title}
              </h2>
              <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">
                {p.subtitle}
              </p>
              <p className="text-gray-300 leading-relaxed">{p.desc}</p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-80 w-full rounded-3xl overflow-hidden shadow-lg"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="text-center py-28">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-6"
        >
          Let’s <span className="text-[#FFD60A]">Build</span> Yours Next
        </motion.h2>
        <motion.a
          href="mailto:alizafar@techodea.com"
          whileHover={{ scale: 1.05 }}
          className="inline-block rounded-xl bg-[#FFD60A] text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-400 transition shadow"
        >
          alizafar@techodea.com
        </motion.a>
      </section>
    </main>
  );
}
