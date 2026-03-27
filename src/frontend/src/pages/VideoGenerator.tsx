import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Download, Loader2, Play, Video, Wand2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const DURATIONS = ["5s", "10s", "15s", "30s"];
const VIDEO_STYLES = ["Cinematic", "Animation", "Documentary", "Social"];

function getUserDisplayName(principal: string): string {
  return `Creator ${principal.slice(0, 6)}`;
}

export default function VideoGenerator() {
  const { identity, clear } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "";
  const userName = getUserDisplayName(principal);
  const userEmail = principal
    ? `${principal.slice(0, 20)}...`
    : "user@creativeai";
  const sidebarUser = { name: userName, email: userEmail, plan: "Pro" };

  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("10s");
  const [style, setStyle] = useState("Cinematic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResults([]);
    await new Promise((r) => setTimeout(r, 2500));
    const seeds = ["vid1", "vid2", "vid3", "vid4"].map(
      (s, i) => `${s}${style}${duration}${i}${Date.now() % 1000}`,
    );
    setResults(seeds.map((s) => `https://picsum.photos/seed/${s}/800/450`));
    setIsGenerating(false);
  }

  return (
    <div className="flex min-h-screen bg-[#0B0F14]">
      <Sidebar
        currentPath="/generate/video"
        user={sidebarUser}
        onLogout={clear}
      />

      <main className="flex-1 ml-64 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1
              className="text-3xl font-bold text-[#E8EEF6] mb-1"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Text to Video
            </h1>
            <p className="text-[#9AA7B5]">
              Describe the video you want to create
            </p>
          </div>

          <div className="grid lg:grid-cols-[380px,1fr] gap-8">
            <div className="space-y-6">
              <div className="bg-[#151C24] border border-[#232C36] rounded-2xl p-6">
                <label
                  htmlFor="video-prompt"
                  className="text-sm font-medium text-[#E8EEF6] block mb-3"
                >
                  Prompt
                </label>
                <Textarea
                  id="video-prompt"
                  placeholder="An astronaut floating weightlessly through a colorful nebula, cinematic camera movement, epic music..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  data-ocid="video_gen.prompt.textarea"
                  className="bg-[#0B0F14] border-[#232C36] text-[#E8EEF6] placeholder:text-[#9AA7B5]/50 resize-none min-h-[120px] focus:border-[#A855F7] focus:ring-[#A855F7]/20"
                />

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#E8EEF6] mb-3">
                    Duration
                  </p>
                  <div className="flex gap-2">
                    {DURATIONS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDuration(d)}
                        data-ocid={`video_gen.duration_${d.replace("s", "")}.toggle`}
                        className={cn(
                          "flex-1 py-2 rounded-lg text-sm font-medium transition-all border",
                          duration === d
                            ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white border-transparent"
                            : "border-[#232C36] text-[#9AA7B5] hover:border-[#A855F7]/50 hover:text-[#E8EEF6] bg-transparent",
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#E8EEF6] mb-3">
                    Style
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {VIDEO_STYLES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStyle(s)}
                        data-ocid={`video_gen.style_${s.toLowerCase()}.toggle`}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm font-medium transition-all border",
                          style === s
                            ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white border-transparent"
                            : "border-[#232C36] text-[#9AA7B5] hover:border-[#A855F7]/50 hover:text-[#E8EEF6] bg-transparent",
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  data-ocid="video_gen.generate.button"
                  className="w-full mt-6 bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white border-0 hover:opacity-90 py-3"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" /> Generate Video
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div>
              {isGenerating && (
                <div
                  className="flex flex-col items-center justify-center h-64"
                  data-ocid="video_gen.loading_state"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center mb-4 animate-pulse">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-[#9AA7B5] text-sm">
                    Rendering your video...
                  </p>
                </div>
              )}

              {!isGenerating && results.length === 0 && (
                <div
                  className="flex flex-col items-center justify-center h-64 text-center"
                  data-ocid="video_gen.empty_state"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#151C24] border border-[#232C36] flex items-center justify-center mb-4">
                    <Video className="w-8 h-8 text-[#9AA7B5]" />
                  </div>
                  <p className="text-[#9AA7B5]">
                    Your generated videos will appear here
                  </p>
                  <p className="text-sm text-[#9AA7B5]/60 mt-1">
                    Enter a prompt and click Generate
                  </p>
                </div>
              )}

              <AnimatePresence>
                {results.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-2 gap-4"
                    data-ocid="video_gen.results.panel"
                  >
                    {results.map((url, i) => (
                      <motion.div
                        key={url}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        data-ocid={`video_gen.result.item.${i + 1}`}
                        className="group relative bg-[#151C24] border border-[#232C36] rounded-xl overflow-hidden"
                      >
                        <div className="relative aspect-video">
                          <img
                            src={url}
                            alt={`Video result ${i + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                              <Play className="w-6 h-6 text-white ml-1" />
                            </div>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={url} download={`ai-video-${i + 1}.mp4`}>
                              <Button
                                size="sm"
                                className="w-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white border-0 text-xs"
                              >
                                <Download className="w-3 h-3 mr-1" /> Download
                              </Button>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
