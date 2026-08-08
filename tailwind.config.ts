import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{js,ts,jsx,tsx}","./components/**/*.{js,ts,jsx,tsx}"], theme:{extend:{colors:{cream:"#fff9ef",ink:"#211c18",saffron:"#e65f21",leaf:"#3f5c42",gold:"#d6a63d"},fontFamily:{sans:["var(--font-inter)"],serif:["var(--font-playfair)"]}}},plugins:[] } satisfies Config;
