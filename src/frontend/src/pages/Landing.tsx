import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Image,
  Sparkles,
  Video,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Image,
    title: "AI Image Generation",
    description:
      "Transform your ideas into stunning visuals with state-of-the-art AI. Generate photorealistic images, artistic illustrations, and everything in between.",
    color: "from-[#2F80FF] to-[#6366F1]",
  },
  {
    icon: Video,
    title: "AI Video Creation",
    description:
      "Bring your stories to life with AI-generated videos. From short clips to cinematic sequences, create professional content in seconds.",
    color: "from-[#A855F7] to-[#EC4899]",
  },
  {
    icon: Zap,
    title: "Smart Templates",
    description:
      "Jumpstart your creativity with curated templates for social media, marketing, art, and more. Customizable and optimized for every platform.",
    color: "from-[#F59E0B] to-[#EF4444]",
  },
];

const steps = [
  {
    num: "01",
    title: "Describe Your Vision",
    desc: "Type a detailed prompt describing what you want to create. Be as specific or abstract as you like.",
  },
  {
    num: "02",
    title: "AI Does the Work",
    desc: "Our advanced AI models process your request and generate multiple high-quality variations instantly.",
  },
  {
    num: "03",
    title: "Download & Share",
    desc: "Pick your favorite result, download in high resolution, and share directly to your platforms.",
  },
];

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: [
      "10 image generations/mo",
      "5 video generations/mo",
      "720p resolution",
      "Community support",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: [
      "500 image generations/mo",
      "100 video generations/mo",
      "4K resolution",
      "Priority processing",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    highlight: true,
  },
  {
    name: "Creator",
    price: "$49",
    period: "/month",
    features: [
      "Unlimited image generations",
      "500 video generations/mo",
      "8K resolution",
      "Commercial license",
      "API access",
      "Dedicated support",
    ],
    cta: "Go Creator",
    highlight: false,
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E8EEF6]">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#232C36] bg-[#0B0F14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            data-ocid="nav.logo.link"
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-bold text-[#E8EEF6] text-lg"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              CreativeAI
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-[#9AA7B5] hover:text-[#E8EEF6] text-sm transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-[#9AA7B5] hover:text-[#E8EEF6] text-sm transition-colors"
            >
              Pricing
            </a>
            <Link
              to="/login"
              data-ocid="nav.login.link"
              className="text-[#9AA7B5] hover:text-[#E8EEF6] text-sm transition-colors"
            >
              Login
            </Link>
          </nav>
          <Link to="/login" data-ocid="nav.get_started.button">
            <Button className="gradient-bg text-white border-0 hover:opacity-90 text-sm">
              Get Started <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-[#2F80FF]/10 text-[#2F80FF] border-[#2F80FF]/30 px-4 py-1.5 text-sm">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Powered by Next-Gen AI
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Create Stunning <span className="gradient-text">AI Content</span>
              <br />
              Instantly
            </h1>
            <p className="text-xl text-[#9AA7B5] max-w-2xl mx-auto mb-10 leading-relaxed">
              Generate breathtaking images and videos from simple text
              descriptions. The fastest path from imagination to creation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" data-ocid="hero.get_started.button">
                <Button
                  size="lg"
                  className="gradient-bg text-white border-0 hover:opacity-90 px-8 text-base"
                >
                  Start Creating Free <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#232C36] text-[#E8EEF6] hover:bg-[#151C24] px-8 text-base bg-transparent"
                >
                  See How It Works
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] to-transparent z-10 h-full pointer-events-none" />
            <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
              {["gen1", "gen3", "gen9", "gen4", "gen6", "gen12"].map(
                (seed, i) => (
                  <div
                    key={seed}
                    className={`rounded-xl overflow-hidden aspect-square bg-[#151C24] border border-[#232C36] ${i === 1 || i === 4 ? "mt-8" : ""}`}
                  >
                    <img
                      src={`https://picsum.photos/seed/${seed}/400/400`}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Everything You Need to Create
            </h2>
            <p className="text-[#9AA7B5] text-lg max-w-2xl mx-auto">
              From concept to final output, CreativeAI gives you
              professional-grade tools that anyone can use.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#151C24] border border-[#232C36] rounded-2xl p-8 hover:border-[#2F80FF]/40 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6`}
                >
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[#E8EEF6]">
                  {f.title}
                </h3>
                <p className="text-[#9AA7B5] leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-[#0E1318]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              How It Works
            </h2>
            <p className="text-[#9AA7B5] text-lg">
              Three simple steps to professional AI content
            </p>
          </div>
          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 items-start"
              >
                <div
                  className="text-4xl font-black gradient-text flex-shrink-0 w-16"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {step.num}
                </div>
                <div className="bg-[#151C24] border border-[#232C36] rounded-xl p-6 flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-[#E8EEF6]">
                    {step.title}
                  </h3>
                  <p className="text-[#9AA7B5]">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Simple, Transparent Pricing
            </h2>
            <p className="text-[#9AA7B5] text-lg">
              Start free. Scale as you grow.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-8 border ${tier.highlight ? "gradient-border bg-[#151C24] relative" : "bg-[#151C24] border-[#232C36]"}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-bg text-white border-0 px-4">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2 text-[#E8EEF6]">
                  {tier.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-black text-[#E8EEF6]">
                    {tier.price}
                  </span>
                  <span className="text-[#9AA7B5]">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-[#9AA7B5]"
                    >
                      <Check className="w-4 h-4 text-[#2F80FF] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/login">
                  <Button
                    className={`w-full ${tier.highlight ? "gradient-bg text-white border-0 hover:opacity-90" : "border-[#232C36] text-[#E8EEF6] hover:bg-[#1A2332] bg-transparent"}`}
                    variant={tier.highlight ? "default" : "outline"}
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#232C36] py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg gradient-bg flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span
                className="font-bold text-[#E8EEF6]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                CreativeAI
              </span>
            </div>
            <div className="flex gap-6 text-sm text-[#9AA7B5]">
              <a
                href="#features"
                className="hover:text-[#E8EEF6] transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="hover:text-[#E8EEF6] transition-colors"
              >
                Pricing
              </a>
              <Link
                to="/login"
                className="hover:text-[#E8EEF6] transition-colors"
              >
                Login
              </Link>
            </div>
            <p className="text-[#9AA7B5] text-sm">
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="text-[#2F80FF] hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
