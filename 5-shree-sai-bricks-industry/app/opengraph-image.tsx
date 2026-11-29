import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Shree Sai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const t = site.theme;
  const c = site.contact;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: t.primary, color: "#fff", padding: 70 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 84, height: 84, borderRadius: 20, background: t.accent, color: t.primary, fontSize: 44, fontWeight: 800, alignItems: "center", justifyContent: "center" }}>{site.mark}</div>
          <div style={{ display: "flex", marginLeft: 24, fontSize: 38, fontWeight: 700 }}>{c.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 800, lineHeight: 1.1 }}>{site.banner}</div>
          <div style={{ display: "flex", width: 140, height: 8, background: t.accent, marginTop: 28 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: t.accent }}>
          <div style={{ display: "flex" }}>{site.area}</div>
          <div style={{ display: "flex" }}>{`+91 ${c.phones[0].number}`}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
