import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, GalleryHorizontalEnd, Image, Video } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { MOCK_GENERATIONS } from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function getUserDisplayName(principal: string): string {
  return `Creator ${principal.slice(0, 6)}`;
}

export default function Gallery() {
  const { identity, clear } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "";
  const userName = getUserDisplayName(principal);
  const userEmail = principal
    ? `${principal.slice(0, 20)}...`
    : "user@creativeai";
  const sidebarUser = { name: userName, email: userEmail, plan: "Pro" };

  const [filter, setFilter] = useState<"all" | "image" | "video">("all");

  const filtered =
    filter === "all"
      ? MOCK_GENERATIONS
      : MOCK_GENERATIONS.filter((g) => g.type === filter);

  return (
    <div className="flex min-h-screen bg-[#0B0F14]">
      <Sidebar currentPath="/gallery" user={sidebarUser} onLogout={clear} />

      <main className="flex-1 ml-64 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1
                className="text-3xl font-bold text-[#E8EEF6] mb-1"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Asset Gallery
              </h1>
              <p className="text-[#9AA7B5]">
                {MOCK_GENERATIONS.length} items total
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#9AA7B5]">
              <GalleryHorizontalEnd className="w-5 h-5" />
              <span className="text-sm">All time</span>
            </div>
          </div>

          <Tabs
            value={filter}
            onValueChange={(v) => setFilter(v as "all" | "image" | "video")}
            className="mb-6"
          >
            <TabsList className="bg-[#151C24] border border-[#232C36] p-1">
              <TabsTrigger
                value="all"
                data-ocid="gallery.all.tab"
                className="data-[state=active]:gradient-bg data-[state=active]:text-white data-[state=active]:border-0"
              >
                All ({MOCK_GENERATIONS.length})
              </TabsTrigger>
              <TabsTrigger
                value="image"
                data-ocid="gallery.images.tab"
                className="data-[state=active]:gradient-bg data-[state=active]:text-white data-[state=active]:border-0"
              >
                <Image className="w-3.5 h-3.5 mr-1.5" /> Images (
                {MOCK_GENERATIONS.filter((g) => g.type === "image").length})
              </TabsTrigger>
              <TabsTrigger
                value="video"
                data-ocid="gallery.videos.tab"
                className="data-[state=active]:gradient-bg data-[state=active]:text-white data-[state=active]:border-0"
              >
                <Video className="w-3.5 h-3.5 mr-1.5" /> Videos (
                {MOCK_GENERATIONS.filter((g) => g.type === "video").length})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            data-ocid="gallery.list"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                data-ocid={`gallery.item.${idx + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.04 }}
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
                    <div className="absolute top-2 left-2">
                      <span className="bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Video className="w-3 h-3" /> Video
                      </span>
                    </div>
                  )}
                  {item.type === "image" && (
                    <div className="absolute top-2 left-2">
                      <span className="bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Image className="w-3 h-3" /> Image
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <a
                      href={item.resultUrl}
                      download={item.title}
                      className="w-full"
                    >
                      <Button
                        size="sm"
                        className="w-full gradient-bg text-white border-0 text-xs"
                        data-ocid={`gallery.download.button.${idx + 1}`}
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
      </main>
    </div>
  );
}
