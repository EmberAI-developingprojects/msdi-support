import Link from "next/link";

const SITE_NAME = "Click4jobs by MSDI";
const APP_NAME = "Click4jobs";
const SUPPORT_EMAIL = "emberai.dev@gmail.com";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#F7F3EC" }}>
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "64px 16px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: 42,
            fontWeight: 800,
            margin: 0,
            color: "#0A3D2C",
          }}
        >
          {SITE_NAME}
        </h1>

        <p
          style={{
            marginTop: 14,
            fontSize: 16,
            lineHeight: 1.6,
            color: "#111",
          }}
        >
          {APP_NAME} is a mobile application connecting job seekers and
          employers in Mongolia. This website provides official information
          and user support.
        </p>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/support"
            style={{
              padding: "12px 18px",
              borderRadius: 12,
              background: "#0A3D2C",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Get Support
          </Link>

          <Link
            href="/privacy"
            style={{
              padding: "12px 18px",
              borderRadius: 12,
              border: "1px solid #ddd",
              background: "#fff",
              color: "#111",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Privacy Policy
          </Link>

          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
              `${APP_NAME} Support`
            )}`}
            style={{
              padding: "12px 18px",
              borderRadius: 12,
              border: "1px solid #ddd",
              background: "#fff",
              color: "#111",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Email Support
          </a>
        </div>

        <footer style={{ marginTop: 64, fontSize: 13, color: "#666" }}>
          © {new Date().getFullYear()} MSDI Consulting Group. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
