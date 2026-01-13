import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "Shipkit";
  const description = searchParams.get("description") || "Ship Your SaaS in Minutes, Not Weeks";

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
          padding: "40px",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* Gradient overlay accent */}
        <div
          style={{
            position: "absolute",
            top: "-50%",
            right: "-10%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-50%",
            left: "-10%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            textAlign: "center",
          }}
        >
          {/* Logo/Brand */}
          <div
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              color: "rgb(96, 165, 250)",
              marginBottom: "30px",
              letterSpacing: "2px",
            }}
          >
            ⚡ SHIPKIT
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: "60px",
              fontWeight: "800",
              color: "white",
              marginBottom: "20px",
              lineHeight: "1.2",
              maxWidth: "800px",
            }}
          >
            {title}
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: "28px",
              color: "rgb(209, 213, 219)",
              marginBottom: "40px",
              maxWidth: "700px",
              lineHeight: "1.4",
            }}
          >
            {description}
          </div>

          {/* Stats/Features */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "40px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "rgb(59, 130, 246)",
                }}
              >
                100%
              </div>
              <div style={{ fontSize: "16px", color: "rgb(156, 163, 175)" }}>Type Safe</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "rgb(6, 182, 212)",
                }}
              >
                0
              </div>
              <div style={{ fontSize: "16px", color: "rgb(156, 163, 175)" }}>Config</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "rgb(34, 197, 94)",
                }}
              >
                Free
              </div>
              <div style={{ fontSize: "16px", color: "rgb(156, 163, 175)" }}>Forever</div>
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
