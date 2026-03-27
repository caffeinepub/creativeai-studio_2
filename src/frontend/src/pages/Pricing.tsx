import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for trying out CreativeAI",
    features: [
      "10 image generations/month",
      "5 video generations/month",
      "720p resolution output",
      "Standard processing speed",
      "Community support",
      "Basic style options",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For creators who need more power",
    features: [
      "500 image generations/month",
      "100 video generations/month",
      "4K resolution output",
      "Priority processing",
      "Priority email support",
      "All style options",
      "Batch generation",
      "Advanced controls",
    ],
    cta: "Start Pro Trial",
    highlight: true,
  },
  {
    name: "Creator",
    price: "$49",
    period: "/month",
    description: "For professionals and teams",
    features: [
      "Unlimited image generations",
      "500 video generations/month",
      "8K resolution output",
      "Fastest processing",
      "Dedicated support",
      "Commercial license",
      "API access",
      "White-label exports",
      "Custom style training",
    ],
    cta: "Go Creator",
    highlight: false,
  },
];

const faqs = [
  {
    id: "cancel",
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel at any time. Your plan remains active until the end of the billing period, and you won't be charged again.",
  },
  {
    id: "downgrade",
    q: "What happens to my generations if I downgrade?",
    a: "All your previously generated content is saved. If you downgrade, you'll still have access to your gallery but will be limited by the new plan's monthly quota.",
  },
  {
    id: "refunds",
    q: "Do you offer refunds?",
    a: "We offer a 7-day money-back guarantee for all paid plans. If you're not satisfied, contact support within 7 days of purchase.",
  },
  {
    id: "license",
    q: "Is the commercial license included in all plans?",
    a: "Commercial usage rights are included in the Creator plan. Free and Pro plans are for personal use only.",
  },
  {
    id: "api",
    q: "How does the API access work?",
    a: "Creator plan members get full REST API access to integrate CreativeAI into your own applications and workflows.",
  },
];

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E8EEF6]">
      <header className="border-b border-[#232C36] bg-[#0B0F14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2"
            data-ocid="pricing_nav.logo.link"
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
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm text-[#9AA7B5] hover:text-[#E8EEF6] transition-colors"
              data-ocid="pricing_nav.login.link"
            >
              Login
            </Link>
            <Link to="/login" data-ocid="pricing_nav.get_started.button">
              <Button className="gradient-bg text-white border-0 hover:opacity-90 text-sm">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1
              className="text-5xl font-extrabold mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-xl text-[#9AA7B5] max-w-xl mx-auto">
              Start free. Scale as your creativity grows. No hidden fees.
            </p>
          </motion.div>
        </section>

        <section className="pb-20 px-6">
          <div
            className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6"
            data-ocid="pricing.plans.list"
          >
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                data-ocid={`pricing.plan.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-8 border relative ${tier.highlight ? "gradient-border bg-[#151C24]" : "bg-[#151C24] border-[#232C36]"}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-bg text-white border-0 px-4">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <h2 className="text-xl font-bold mb-1 text-[#E8EEF6]">
                  {tier.name}
                </h2>
                <p className="text-sm text-[#9AA7B5] mb-4">
                  {tier.description}
                </p>
                <div className="mb-6">
                  <span className="text-5xl font-black text-[#E8EEF6]">
                    {tier.price}
                  </span>
                  <span className="text-[#9AA7B5]">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-[#9AA7B5]"
                    >
                      <Check className="w-4 h-4 text-[#2F80FF] flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/login">
                  <Button
                    className={`w-full ${tier.highlight ? "gradient-bg text-white border-0 hover:opacity-90" : "border-[#232C36] text-[#E8EEF6] hover:bg-[#1A2332] bg-transparent"}`}
                    variant={tier.highlight ? "default" : "outline"}
                    data-ocid={`pricing.plan.cta.button.${i + 1}`}
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-20 px-6 bg-[#0E1318]">
          <div className="max-w-2xl mx-auto">
            <h2
              className="text-3xl font-bold text-center mb-12"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={faq.id}
                  className="bg-[#151C24] border border-[#232C36] rounded-xl overflow-hidden"
                  data-ocid={`pricing.faq.item.${i + 1}`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(openFaq === faq.id ? null : faq.id)
                    }
                    className="flex items-center justify-between w-full px-6 py-4 text-left"
                  >
                    <span className="font-medium text-[#E8EEF6] text-sm">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9AA7B5] transition-transform flex-shrink-0 ml-4 ${openFaq === faq.id ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openFaq === faq.id && (
                    <div className="px-6 pb-4 text-sm text-[#9AA7B5] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#232C36] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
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
          <div className="flex gap-6 text-sm text-[#9AA7B5]">
            <Link to="/" className="hover:text-[#E8EEF6] transition-colors">
              Home
            </Link>
            <Link
              to="/login"
              className="hover:text-[#E8EEF6] transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
