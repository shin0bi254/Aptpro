import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#102e3b",
          color: "#fff",
          padding: 80,
          fontSize: 70,
        }}
      >
        <div>AptPro</div>
        <div>Business &amp; IT Solutions</div>
      </div>
    ),
    size,
  );
}
