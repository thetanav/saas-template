import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* Gradient overlays */}
        <div
          style={{
            position: "absolute",
            top: "-50%",
            right: "-10%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
            maxWidth: "900px",
          }}
        >
          <div
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "rgb(6, 182, 212)",
              marginBottom: "30px",
              letterSpacing: "3px",
            }}
          >
            ⚡ SHIPKIT
          </div>

          <div
            style={{
              fontSize: "68px",
              fontWeight: "900",
              color: "white",
              marginBottom: "30px",
              lineHeight: "1.2",
            }}
          >
            What is Shipkit?
          </div>

          <div
            style={{
              fontSize: "32px",
              color: "rgb(156, 163, 175)",
              marginBottom: "50px",
              maxWidth: "800px",
              lineHeight: "1.5",
            }}
          >
            A complete, production-ready SaaS template that saves you 12-20 hours of setup work. Everything you need to launch your SaaS product.
          </div>

          {/* Key numbers */}
          <div
            style={{
              display: "flex",
              gap: "60px",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: "900",
                  color: "rgb(59, 130, 246)",
                }}
              >
                12-20h
              </div>
              <div style={{ fontSize: "18px", color: "rgb(107, 114, 128)", marginTop: "8px" }}>
                Time Saved
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: "900",
                  color: "rgb(6, 182, 212)",
                }}
              >
                5
              </div>
              <div style={{ fontSize: "18px", color: "rgb(107, 114, 128)", marginTop: "8px" }}>
                Core Features
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: "900",
                  color: "rgb(34, 197, 94)",
                }}
              >
                $0
              </div>
              <div style={{ fontSize: "18px", color: "rgb(107, 114, 128)", marginTop: "8px" }}>
                Forever
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
