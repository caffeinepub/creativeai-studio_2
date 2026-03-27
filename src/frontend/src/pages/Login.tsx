import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Login() {
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      void navigate({ to: "/dashboard" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-[#0B0F14] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-[#151C24] border border-[#232C36] rounded-2xl p-10 shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1
              className="text-2xl font-bold text-[#E8EEF6] mb-1"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Sign in to CreativeAI
            </h1>
            <p className="text-[#9AA7B5] text-sm">
              Create stunning AI content instantly
            </p>
          </div>

          {/* Login button */}
          <Button
            onClick={login}
            disabled={isLoggingIn || isInitializing}
            data-ocid="login.submit_button"
            className="w-full gradient-bg text-white border-0 hover:opacity-90 py-3 text-base font-medium mb-6"
            size="lg"
          >
            {isLoggingIn ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Connecting...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Continue with Internet Identity
              </span>
            )}
          </Button>

          {/* Trust badge */}
          <div className="flex items-center gap-2 text-xs text-[#9AA7B5] justify-center mb-6">
            <Shield className="w-3.5 h-3.5 text-[#2F80FF]" />
            Secured by Internet Identity — no passwords needed
          </div>

          <div className="border-t border-[#232C36] pt-6 text-center">
            <p className="text-sm text-[#9AA7B5]">
              New to CreativeAI?{" "}
              <Link to="/" className="text-[#2F80FF] hover:underline">
                Learn more
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[#9AA7B5] mt-6">
          <Link to="/" className="hover:text-[#E8EEF6] transition-colors">
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
