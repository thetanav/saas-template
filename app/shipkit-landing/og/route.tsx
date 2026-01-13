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
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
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
              color: "rgb(96, 165, 250)",
              marginBottom: "30px",
              letterSpacing: "3px",
            }}
          >
            ⚡ SHIPKIT
          </div>

          <div
            style={{
              fontSize: "72px",
              fontWeight: "900",
              background: "linear-gradient(135deg, rgb(255, 255, 255) 0%, rgb(209, 213, 219) 100%)",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "30px",
              lineHeight: "1.1",
            }}
          >
            Ship Your SaaS in Minutes, Not Weeks
          </div>

          <div
            style={{
              fontSize: "32px",
              color: "rgb(156, 163, 175)",
              marginBottom: "50px",
              maxWidth: "800px",
            }}
          >
            Production-ready SaaS template with auth, database, payments, and more. Free forever.
          </div>

          {/* Feature chips */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["Next.js 16", "React 19", "TypeScript", "Prisma", "Better Auth", "Tailwind"].map(
              (feature) => (
                <div
                  key={feature}
                  style={{
                    background: "rgba(59, 130, 246, 0.1)",
                    border: "2px solid rgb(59, 130, 246)",
                    borderRadius: "24px",
                    padding: "12px 24px",
                    fontSize: "18px",
                    color: "rgb(96, 165, 250)",
                    fontWeight: "600",
                  }}
                >
                  {feature}
                </div>
              )
            )}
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
