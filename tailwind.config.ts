import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { brand: { orange: "#F26A10", amber: "#FFC20E", sky: "#00AEEF", navy: "#0B4A8F", midnight: "#06264D", warm: "#FAF7F2" } },
    fontFamily: { display: ["var(--font-playfair)", "Georgia", "serif"], body: ["var(--font-inter)", "sans-serif"] },
    boxShadow: { velvet: "0 25px 80px rgba(2,16,37,.24)", card: "0 18px 50px rgba(8,35,69,.10)" },
    backgroundImage: {
      "hero-spotlight": "radial-gradient(ellipse at 77% 37%, rgba(0,174,239,.18), transparent 34%), radial-gradient(ellipse at 25% 20%, rgba(255,194,14,.10), transparent 35%), linear-gradient(135deg, #06264D 0%, #041b38 100%)",
      "navy-fade": "linear-gradient(135deg, #0B4A8F 0%, #06264D 76%)"
    },
    keyframes: {
      marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      float: { "0%, 100%": { transform: "translateY(0) rotate(0deg)" }, "50%": { transform: "translateY(-10px) rotate(1deg)" } }
    },
    animation: { marquee: "marquee 34s linear infinite", float: "float 7s ease-in-out infinite" }
  } }, plugins: []
};
export default config;
