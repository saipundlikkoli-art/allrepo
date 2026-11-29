import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { primary: "var(--primary)", accent: "var(--accent)", soft: "var(--soft)" }, fontFamily: { head: ["var(--head)"] } } },
  plugins: [],
};
export default config;
