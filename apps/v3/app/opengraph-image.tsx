import { ImageResponse } from "next/og"

export const alt = "lvcn — React Native & Expo UI Components"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090b",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            color: "#a1a1aa",
            marginBottom: 20,
          }}
        >
          lvcn-ui
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            marginBottom: 24,
          }}
        >
          Tailwind UI for Expo &amp; React Native
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#d4d4d8",
            maxWidth: 920,
            lineHeight: 1.35,
          }}
        >
          Copy, customize, and own accessible components styled with NativeWind and Uniwind.
        </div>
      </div>
    ),
    { ...size }
  )
}
