import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | Click4jobs by MSDI",
  description:
    "Get help with Click4jobs by MSDI. Contact support, find answers, and view policy links.",
  robots: { index: true, follow: true },
};

const SUPPORT_EMAIL = "emberai.dev@gmail.com";
const APP_NAME = "Click4jobs by MSDI";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 18,
        fontWeight: 600,
        color: "#0A3D2C",
        margin: 0,
      }}
    >
      {children}
    </h2>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        borderRadius: 16,
        border: "1px solid #e5e7eb",
        background: "#fff",
        padding: 24,
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
      }}
    >
      <SectionTitle>{title}</SectionTitle>
      <div
        style={{
          marginTop: 12,
          fontSize: 15,
          lineHeight: 1.6,
          color: "#374151",
        }}
      >
        {children}
      </div>
    </section>
  );
}

export default function SupportPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#F7F3EC" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(247, 243, 236, 0.9)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{ maxWidth: 760, margin: "0 auto", padding: "12px 16px" }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              borderRadius: 12,
              border: "1px solid #d1d5db",
              background: "#fff",
              padding: "8px 12px",
              fontSize: 14,
              fontWeight: 600,
              color: "#111",
              textDecoration: "none",
            }}
          >
            ← Back
          </Link>
        </div>
      </div>

      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "32px 16px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <header
          style={{
            borderRadius: 24,
            border: "1px solid #e5e7eb",
            background: "#fff",
            padding: 32,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
          }}
        >
          <p style={{ fontSize: 12, fontWeight: 500, color: "#6b7280", margin: 0 }}>
            Support
          </p>
          <h1
            style={{
              marginTop: 8,
              fontSize: 30,
              fontWeight: 700,
              color: "#0A3D2C",
            }}
          >
            {APP_NAME} — Help Center
          </h1>
          <p
            style={{
              marginTop: 12,
              fontSize: 15,
              lineHeight: 1.6,
              color: "#374151",
            }}
          >
            If you need help, contact us or check the quick answers below. We
            usually respond within 1-2 business days.
          </p>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                `${APP_NAME} Support`
              )}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "#0A3D2C",
                padding: "12px 16px",
                fontSize: 14,
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
              }}
            >
              Email Support
            </a>
          </div>

          <div style={{ marginTop: 16, fontSize: 13, color: "#6b7280" }}>
            Email:{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              style={{ color: "#0A3D2C", textDecoration: "underline" }}
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </header>

        <div
          style={{
            marginTop: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <Card title="Common issues (quick fixes)">
            <ul style={{ paddingLeft: 20, margin: 0, lineHeight: 1.8 }}>
              <li>
                <b>Can&apos;t sign in:</b> double-check your email and password,
                check your network connection, and try the &quot;Forgot password&quot;
                option.
              </li>
              <li>
                <b>App crashes:</b> update to the latest version and restart
                your device.
              </li>
              <li>
                <b>Application not sending:</b> check your internet connection
                and try again.
              </li>
            </ul>
          </Card>

          <Card title="What to include when you contact us">
            <ul style={{ paddingLeft: 20, margin: 0, lineHeight: 1.8 }}>
              <li>Your account email</li>
              <li>Device model + iOS or Android version</li>
              <li>App version (visible on the Profile screen)</li>
              <li>Screenshot or video of the problem</li>
            </ul>
          </Card>

          <section
            style={{
              borderRadius: 16,
              border: "1px solid #e5e7eb",
              background: "#fff",
              padding: 24,
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            }}
          >
            <SectionTitle>Links</SectionTitle>
            <div
              style={{
                marginTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: 14,
              }}
            >
              <Link
                href="/privacy"
                style={{ color: "#0A3D2C", textDecoration: "underline" }}
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                style={{ color: "#0A3D2C", textDecoration: "underline" }}
              >
                Terms of Service
              </Link>
            </div>
          </section>

          <Card title="Business / Partnerships">
            <p style={{ margin: 0 }}>
              For business inquiries, contact{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Business`}
                style={{ color: "#0A3D2C", textDecoration: "underline" }}
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              with subject &quot;Business&quot;.
            </p>
          </Card>
        </div>

        <footer
          style={{
            marginTop: 40,
            textAlign: "center",
            fontSize: 12,
            color: "#6b7280",
          }}
        >
          © {new Date().getFullYear()} MSDI Consulting Group. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
