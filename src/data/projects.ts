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
    slug: "rumah-kenangan",
    name: "Rumah Kenangan",
    year: 2024,
    location: "Yogyakarta, Indonesia",
    thumb: p1,
    gallery: [p1, p3, p5],
    description:
      "Rumah tinggal yang melarutkan batas antara interior dan hutan di sekitarnya. Volume putih melayang di atas lereng, dibingkai oleh dasar kaca yang menerus.",
    tools: ["AutoCAD", "SketchUp", "Lumion", "Photoshop"],
    category: "Hunian",
  },
  {
    slug: "museum-shiro",
    name: "Museum Shiro",
    year: 2023,
    location: "Bandung, Indonesia",
    thumb: p2,
    gallery: [p2, p1, p6],
    description:
      "Museum kota yang dipahat dari satu volume putih — bidang-bidang yang melipat menuntun pejalan kaki dari plaza menuju galeri melalui rangkaian ambang yang terbentuk dengan halus.",
    tools: ["Rhino", "Grasshopper", "V-Ray", "Illustrator"],
    category: "Budaya",
  },
  {
    slug: "paviliun-wabi",
    name: "Paviliun Wabi",
    year: 2024,
    location: "Ubud, Indonesia",
    thumb: p3,
    gallery: [p3, p5, p1],
    description:
      "Paviliun teh kontemporer berbahan kayu. Taman batu, sekat kisi-kisi, dan bubungan terbuka membingkai ritual cahaya dan napas yang lambat.",
    tools: ["SketchUp", "Enscape", "Procreate"],
    category: "Budaya",
  },
  {
    slug: "vila-laut",
    name: "Vila Laut",
    year: 2025,
    location: "Lombok, Indonesia",
    thumb: p4,
    gallery: [p4, p1, p2],
    description:
      "Vila pesisir di mana kolam infinitas memperluas garis cakrawala. Dinding putih yang masif melindungi dari angin sambil membuka diri sepenuhnya ke arah laut.",
    tools: ["Revit", "Lumion", "Photoshop"],
    category: "Hunian",
  },
  {
    slug: "studi-sketsa",
    name: "Studi Sketsa",
    year: 2023,
    location: "Jakarta, Indonesia",
    thumb: p5,
    gallery: [p5, p3, p1],
    description:
      "Serangkaian gambar tangan yang mengeksplorasi proporsi, ambang, dan cahaya. Tinta di atas kertas krem — sahabat lambat dari setiap rancangan.",
    tools: ["Tinta", "Cat Air", "Procreate"],
    category: "Studi",
  },
  {
    slug: "menara-midori",
    name: "Menara Midori",
    year: 2024,
    location: "Surabaya, Indonesia",
    thumb: p6,
    gallery: [p6, p2, p4],
    description:
      "Tiga menara campuran fungsi yang dibungkus teras-teras hijau. Lanskap vertikal melembutkan garis langit dan menghadirkan bayangan ke setiap apartemen.",
    tools: ["Revit", "Rhino", "V-Ray"],
    category: "Urban",
  },
];
