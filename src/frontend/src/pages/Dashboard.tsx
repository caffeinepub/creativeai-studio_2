import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "@tanstack/react-router";
import { Download, Image, TrendingUp, Video, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Sidebar } from "../components/Sidebar";
import { MOCK_GENERATIONS } from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function getUserDisplayName(principal: string): string {
  return `Creator ${principal.slice(0, 6)}`;
}

export default function Dashboard() {
  const { identity, clear } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "";
  const userName = getUserDisplayName(principal);
  const userEmail = principal
    ? `${principal.slice(0, 20)}...`
    : "user@creativeai";

  const sidebarUser = { name: userName, email: userEmail, plan: "Pro" };
  const recentItems = MOCK_GENERATIONS.slice(0, 8);

  return (
    <div className="flex min-h-screen bg-[#0B0F14]">
      <Sidebar currentPath="/dashboard" user={sidebarUser} onLogout={clear} />

      <main className="flex-1 ml-64 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1
              className="text-3xl font-bold text-[#E8EEF6] mb-1"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Welcome back, {userName} 👋
            </h1>
            <p className="text-[#9AA7B5]">Here's what you've been creating</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#151C24] border border-[#232C36] rounded-2xl p-6 hover:border-[#2F80FF]/40 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2F80FF] to-[#6366F1] flex items-center justify-center">
                  <Image className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#E8EEF6]">
                    Text to Image
                  </h2>
                  <p className="text-sm text-[#9AA7B5]">
                    Generate images from prompts
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/generate/image"
                  className="flex-1"
                  data-ocid="dashboard.image_generate.button"
                >
                  <Button className="w-full gradient-bg text-white border-0 hover:opacity-90">
                    <Zap className="w-4 h-4 mr-2" /> Generate Now
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-[#232C36] text-[#9AA7B5] hover:bg-[#1A2332] hover:text-[#E8EEF6] bg-transparent"
                  data-ocid="dashboard.image_settings.button"
                >
                  Settings
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#151C24] border border-[#232C36] rounded-2xl p-6 hover:border-[#A855F7]/40 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#E8EEF6]">
                    Text to Video
                  </h2>
                  <p className="text-sm text-[#9AA7B5]">
                    Create videos from text
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/generate/video"
                  className="flex-1"
                  data-ocid="dashboard.video_generate.button"
                >
                  <Button className="w-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white border-0 hover:opacity-90">
                    <Zap className="w-4 h-4 mr-2" /> Generate Now
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-[#232C36] text-[#9AA7B5] hover:bg-[#1A2332] hover:text-[#E8EEF6] bg-transparent"
                  data-ocid="dashboard.video_settings.button"
                >
                  Settings
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="bg-[#151C24] border border-[#232C36] rounded-2xl p-6 mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#2F80FF]" />
                <h3 className="font-semibold text-[#E8EEF6]">Monthly Usage</h3>
              </div>
              <span className="text-sm text-[#9AA7B5]">Pro Plan</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#9AA7B5]">Image Generations</span>
                  <span className="text-[#E8EEF6] font-medium">124 / 500</span>
                </div>
                <Progress value={25} className="h-2 bg-[#232C36]" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#9AA7B5]">Video Generations</span>
                  <span className="text-[#E8EEF6] font-medium">18 / 100</span>
                </div>
                <Progress value={18} className="h-2 bg-[#232C36]" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-xl font-semibold text-[#E8EEF6]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Recent Generations
              </h2>
              <Link
                to="/gallery"
                className="text-sm text-[#2F80FF] hover:underline"
                data-ocid="dashboard.view_all.link"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recentItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  data-ocid={`dashboard.generation.item.${idx + 1}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-[#151C24] border border-[#232C36] rounded-xl overflow-hidden hover:border-[#2F80FF]/40 transition-colors"
                >
                  <div className="relative aspect-square">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                          <Video className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <a
                        href={item.resultUrl}
                        download={item.title}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full"
                      >
                        <Button
                          size="sm"
                          className="w-full gradient-bg text-white border-0 text-xs py-1"
                        >
                          <Download className="w-3 h-3 mr-1" /> Download
                        </Button>
                      </a>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-[#E8EEF6] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#9AA7B5] mt-0.5">
                      {item.createdAt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
