import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: site.theme.primary, color: site.theme.accent, fontSize: 34, fontWeight: 800, borderRadius: 14 }}>{site.mark}</div>,
    { ...size }
  );
}
