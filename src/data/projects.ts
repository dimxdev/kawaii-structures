import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

export type Project = {
  slug: string;
  name: string;
  year: number;
  location: string;
  thumb: string;
  gallery: string[];
  description: string;
  tools: string[];
  category: string;
};

export const projects: Project[] = [
  {
    slug: "kioku-residence",
    name: "Kioku Residence",
    year: 2024,
    location: "Kyoto, Japan",
    thumb: p1,
    gallery: [p1, p3, p5],
    description:
      "A quiet single-family home dissolving the boundary between interior and forest. White volumes float above the slope, framed by a continuous glass plinth.",
    tools: ["AutoCAD", "SketchUp", "Lumion", "Photoshop"],
    category: "Residential",
  },
  {
    slug: "shiro-museum",
    name: "Shiro Museum",
    year: 2023,
    location: "Kanazawa, Japan",
    thumb: p2,
    gallery: [p2, p1, p6],
    description:
      "A civic museum carved from a single white volume — folded planes guide pedestrians from plaza to galleries through a series of sculpted thresholds.",
    tools: ["Rhino", "Grasshopper", "V-Ray", "Illustrator"],
    category: "Cultural",
  },
  {
    slug: "wabi-pavilion",
    name: "Wabi Pavilion",
    year: 2024,
    location: "Nara, Japan",
    thumb: p3,
    gallery: [p3, p5, p1],
    description:
      "A contemporary tea pavilion in timber. Stone garden, slatted screens and an open ridge frame slow rituals of light and breath.",
    tools: ["SketchUp", "Enscape", "Procreate"],
    category: "Cultural",
  },
  {
    slug: "umi-villa",
    name: "Umi Villa",
    year: 2025,
    location: "Setouchi, Japan",
    thumb: p4,
    gallery: [p4, p1, p2],
    description:
      "A coastal villa where the infinity pool extends the horizon. Heavy white walls shelter from the wind while opening fully to the seto sea.",
    tools: ["Revit", "Lumion", "Photoshop"],
    category: "Residential",
  },
  {
    slug: "sketchbook-studies",
    name: "Sketchbook Studies",
    year: 2023,
    location: "Tokyo, Japan",
    thumb: p5,
    gallery: [p5, p3, p1],
    description:
      "A series of hand drawings exploring proportion, threshold and light. Ink on cream paper — the slow companion to every design.",
    tools: ["Ink", "Watercolour", "Procreate"],
    category: "Studies",
  },
  {
    slug: "midori-towers",
    name: "Midori Towers",
    year: 2024,
    location: "Osaka, Japan",
    thumb: p6,
    gallery: [p6, p2, p4],
    description:
      "A trio of mixed-use towers wrapped in planted terraces. Vertical landscape softens the skyline and brings shadow into every apartment.",
    tools: ["Revit", "Rhino", "V-Ray"],
    category: "Urban",
  },
];
