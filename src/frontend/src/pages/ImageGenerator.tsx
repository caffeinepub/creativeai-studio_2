import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Download, Image, Loader2, Wand2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const STYLES = ["Realistic", "Artistic", "Anime", "Cinematic"];
const RATIOS = ["1:1", "16:9", "4:3"];

const DEMO_IMAGES = ["photo1", "photo2", "photo3", "photo4"].map(
  (seed) => `https://picsum.photos/seed/${seed}/800/600`,
);

function getUserDisplayName(principal: string): string {
  return `Creator ${principal.slice(0, 6)}`;
}

export default function ImageGenerator() {
  const { identity, clear } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "";
  const userName = getUserDisplayName(principal);
  const userEmail = principal
    ? `${principal.slice(0, 20)}...`
    : "user@creativeai";
  const sidebarUser = { name: userName, email: userEmail, plan: "Pro" };

  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [ratio, setRatio] = useState("1:1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResults([]);
    await new Promise((r) => setTimeout(r, 2500));
    const seeds = [prompt.slice(0, 8), style, ratio, "x"].map(
      (s, i) => `${s.replace(/\s/g, "")}${i}${Date.now() % 1000}`,
    );
    setResults(seeds.map((s) => `https://picsum.photos/seed/${s}/800/600`));
    setIsGenerating(false);
  }

  return (
    <div className="flex min-h-screen bg-[#0B0F14]">
      <Sidebar
        currentPath="/generate/image"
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
              Text to Image
            </h1>
            <p className="text-[#9AA7B5]">Describe what you want to create</p>
          </div>

          <div className="grid lg:grid-cols-[380px,1fr] gap-8">
            <div className="space-y-6">
              <div className="bg-[#151C24] border border-[#232C36] rounded-2xl p-6">
                <label
                  htmlFor="image-prompt"
                  className="text-sm font-medium text-[#E8EEF6] block mb-3"
                >
                  Prompt
                </label>
                <Textarea
                  id="image-prompt"
                  placeholder="A majestic dragon soaring over a neon-lit cyberpunk city at night, highly detailed, 8K..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  data-ocid="image_gen.prompt.textarea"
                  className="bg-[#0B0F14] border-[#232C36] text-[#E8EEF6] placeholder:text-[#9AA7B5]/50 resize-none min-h-[120px] focus:border-[#2F80FF] focus:ring-[#2F80FF]/20"
                />

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#E8EEF6] mb-3">
                    Style
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {STYLES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStyle(s)}
                        data-ocid={`image_gen.style_${s.toLowerCase()}.toggle`}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm font-medium transition-all border",
                          style === s
                            ? "gradient-bg text-white border-transparent"
                            : "border-[#232C36] text-[#9AA7B5] hover:border-[#2F80FF]/50 hover:text-[#E8EEF6] bg-transparent",
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#E8EEF6] mb-3">
                    Aspect Ratio
                  </p>
                  <div className="flex gap-2">
                    {RATIOS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRatio(r)}
                        data-ocid={`image_gen.ratio_${r.replace(":", "x")}.toggle`}
                        className={cn(
                          "flex-1 py-2 rounded-lg text-sm font-medium transition-all border",
                          ratio === r
                            ? "gradient-bg text-white border-transparent"
                            : "border-[#232C36] text-[#9AA7B5] hover:border-[#2F80FF]/50 hover:text-[#E8EEF6] bg-transparent",
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  data-ocid="image_gen.generate.button"
                  className="w-full mt-6 gradient-bg text-white border-0 hover:opacity-90 py-3"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" /> Generate Image
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div>
              {isGenerating && (
                <div
                  className="flex flex-col items-center justify-center h-64"
                  data-ocid="image_gen.loading_state"
                >
                  <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mb-4 animate-pulse">
                    <Image className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-[#9AA7B5] text-sm">
                    Creating your masterpiece...
                  </p>
                </div>
              )}

              {!isGenerating && results.length === 0 && (
                <div
                  className="flex flex-col items-center justify-center h-64 text-center"
                  data-ocid="image_gen.empty_state"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#151C24] border border-[#232C36] flex items-center justify-center mb-4">
                    <Image className="w-8 h-8 text-[#9AA7B5]" />
                  </div>
                  <p className="text-[#9AA7B5]">
                    Your generated images will appear here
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
                    data-ocid="image_gen.results.panel"
                  >
                    {results.map((url, i) => (
                      <motion.div
                        key={url}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        data-ocid={`image_gen.result.item.${i + 1}`}
                        className="group relative bg-[#151C24] border border-[#232C36] rounded-xl overflow-hidden"
                      >
                        <img
                          src={url}
                          alt={`Result ${i + 1}`}
                          className="w-full aspect-square object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <a href={url} download={`ai-image-${i + 1}.jpg`}>
                            <Button
                              size="sm"
                              className="w-full gradient-bg text-white border-0 text-xs"
                            >
                              <Download className="w-3 h-3 mr-1" /> Download
                            </Button>
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {results.length === 0 && !isGenerating && (
                <div className="mt-8">
                  <p className="text-xs text-[#9AA7B5]/60 uppercase tracking-wider mb-4">
                    Example outputs
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {DEMO_IMAGES.map((url) => (
                      <div
                        key={url}
                        className="rounded-xl overflow-hidden border border-[#232C36] aspect-square"
                      >
                        <img
                          src={url}
                          alt=""
                          className="w-full h-full object-cover opacity-50"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
