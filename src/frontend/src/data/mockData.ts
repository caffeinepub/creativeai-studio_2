export interface Generation {
  id: string;
  type: "image" | "video";
  prompt: string;
  title: string;
  resultUrl: string;
  thumbnailUrl: string;
  createdAt: string;
}

export const MOCK_GENERATIONS: Generation[] = [
  {
    id: "1",
    type: "image",
    prompt: "Cyberpunk cityscape at night",
    title: "Cyberpunk City",
    resultUrl: "https://picsum.photos/seed/gen1/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen1/400/300",
    createdAt: "2026-03-25",
  },
  {
    id: "2",
    type: "video",
    prompt: "Ocean waves at sunset",
    title: "Ocean Sunset",
    resultUrl: "https://picsum.photos/seed/gen2/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen2/400/300",
    createdAt: "2026-03-24",
  },
  {
    id: "3",
    type: "image",
    prompt: "Abstract geometric art",
    title: "Geometric Abstract",
    resultUrl: "https://picsum.photos/seed/gen3/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen3/400/300",
    createdAt: "2026-03-23",
  },
  {
    id: "4",
    type: "image",
    prompt: "Forest with morning fog",
    title: "Misty Forest",
    resultUrl: "https://picsum.photos/seed/gen4/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen4/400/300",
    createdAt: "2026-03-22",
  },
  {
    id: "5",
    type: "video",
    prompt: "City time-lapse",
    title: "City Time-lapse",
    resultUrl: "https://picsum.photos/seed/gen5/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen5/400/300",
    createdAt: "2026-03-21",
  },
  {
    id: "6",
    type: "image",
    prompt: "Futuristic robot portrait",
    title: "Robot Portrait",
    resultUrl: "https://picsum.photos/seed/gen6/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen6/400/300",
    createdAt: "2026-03-20",
  },
  {
    id: "7",
    type: "image",
    prompt: "Watercolor landscape painting",
    title: "Watercolor Landscape",
    resultUrl: "https://picsum.photos/seed/gen7/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen7/400/300",
    createdAt: "2026-03-19",
  },
  {
    id: "8",
    type: "video",
    prompt: "Space nebula flythrough",
    title: "Space Nebula",
    resultUrl: "https://picsum.photos/seed/gen8/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen8/400/300",
    createdAt: "2026-03-18",
  },
  {
    id: "9",
    type: "image",
    prompt: "Neon-lit Tokyo street",
    title: "Tokyo Neon",
    resultUrl: "https://picsum.photos/seed/gen9/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen9/400/300",
    createdAt: "2026-03-17",
  },
  {
    id: "10",
    type: "image",
    prompt: "Medieval castle in winter",
    title: "Winter Castle",
    resultUrl: "https://picsum.photos/seed/gen10/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen10/400/300",
    createdAt: "2026-03-16",
  },
  {
    id: "11",
    type: "video",
    prompt: "Volcano eruption cinematic",
    title: "Volcano Eruption",
    resultUrl: "https://picsum.photos/seed/gen11/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen11/400/300",
    createdAt: "2026-03-15",
  },
  {
    id: "12",
    type: "image",
    prompt: "Minimalist mountain sunset",
    title: "Mountain Sunset",
    resultUrl: "https://picsum.photos/seed/gen12/800/600",
    thumbnailUrl: "https://picsum.photos/seed/gen12/400/300",
    createdAt: "2026-03-14",
  },
];
