
import logo from "./logo.svg";
import gradientBackground from "./gradientBackground.png";
import user_group from "./user_group.png";
import { Eraser, FileText, Hash, Image, Scissors, SquarePen } from "lucide-react";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";


export const assets = {
    logo,
    gradientBackground,
    user_group,
    star_icon,
    star_dull_icon,

   
};

export const AiToolsData = [
  {
    title: "Smart Blog Writer",
    description: "Craft detailed, SEO-friendly blog posts with ease using our AI-powered writing assistant.",
    Icon: SquarePen,
    bg: { from: "#2563eb", to: "#1e40af" },
    path: "/ai/blog-writer",
  },
  {
    title: "Creative Title Maker",
    description: "Instantly generate catchy, optimized titles for your articles and campaigns.",
    Icon: Hash,
    bg: { from: "#7c3aed", to: "#4c1d95" },
    path: "/ai/title-generator",
  },
  {
    title: "AI Image Creator",
    description: "Transform your imagination into high-quality visuals using AI image generation.",
    Icon: Image,
    bg: { from: "#d946ef", to: "#86198f" },
    path: "/ai/image-creator",
  },
  {
    title: "Background Remover",
    description: "Remove unwanted backgrounds from your images instantly with precision.",
    Icon: Eraser,
    bg: { from: "#f97316", to: "#c2410c" },
    path: "/ai/remove-background",
  },
  {
   title: 'Object Removal',
        description: 'Remove unwanted objects from your images seamlessly with our AI object removal tool.',
        Icon: Scissors,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/remove-object',
  },
  {
    title: "Resume Reviewer",
    description: "Get personalized feedback on your resume to stand out in job applications.",
    Icon: FileText,
    bg: { from: "#059669", to: "#064e3b" },
    path: "/ai/review-resume",
  },
  
];
