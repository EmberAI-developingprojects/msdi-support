"use client";

import { useRouter } from "next/navigation";

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <main style={{ background: "#F7F3EC", minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "28px 16px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#111",
        }}
      >
        <button
          onClick={() => router.back()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid #ddd",
            background: "#fff",
            borderRadius: 12,
            padding: "10px 14px",
            fontWeight: 700,
            cursor: "pointer",
          }}
          aria-label="Go back"
        >
          ← Back
        </button>

        <h1 style={{ fontSize: 34, fontWeight: 800, marginTop: 18, color: "#0A3D2C" }}>
          Privacy Policy
        </h1>

        <p style={{ marginTop: 12, color: "#555", fontSize: 14 }}>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section style={{ marginTop: 32, lineHeight: 1.7, fontSize: 15 }}>
          <p>
            Click4jobs by MSDI (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is operated by MSDI
            Consulting Group. This Privacy Policy explains how we collect,
            use, store, and protect user information when you use our mobile
            application and related services.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Information We Collect
          </h2>
          <ul style={{ marginTop: 12, paddingLeft: 20, lineHeight: 1.7 }}>
            <li>
              Account information: full name, email address, phone number (if
              provided), and company name (for employer accounts)
            </li>
            <li>
              Job application data: resume content, cover letters, and
              application status
            </li>
            <li>
              Job posting data (for employers): position details, requirements,
              and applicant interactions
            </li>
            <li>
              Usage data and analytics to improve app performance and user
              experience
            </li>
            <li>
              Device information: device model, operating system version, and
              app version
            </li>
          </ul>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            How We Use Information
          </h2>
          <ul style={{ marginTop: 12, paddingLeft: 20, lineHeight: 1.7 }}>
            <li>To provide and maintain app functionality</li>
            <li>
              To facilitate connections between job seekers and employers
            </li>
            <li>To improve user experience and app quality</li>
            <li>To respond to user support requests</li>
            <li>To comply with legal and regulatory requirements</li>
          </ul>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Data Sharing
          </h2>
          <p style={{ marginTop: 12 }}>
            When job seekers apply to a position, their application information
            (including profile details and resume) is shared with the relevant
            employer. We do not sell, rent, or trade personal data to third
            parties. Information may be shared only when required by law or
            when necessary to operate core features of the app (such as Firebase
            for authentication and data storage).
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Data Security
          </h2>
          <p style={{ marginTop: 12 }}>
            We implement reasonable technical and organizational measures to
            protect user information against unauthorized access, loss, or
            misuse. User authentication is handled by Firebase Authentication.
            However, no system is completely secure.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Children&apos;s Privacy
          </h2>
          <p style={{ marginTop: 12 }}>
            Click4jobs is not intended for children under the age of 16. We do
            not knowingly collect personal information from children.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Your Rights
          </h2>
          <p style={{ marginTop: 12 }}>
            You may request access, correction, or deletion of your personal
            information by contacting us using the details below. Account
            deletion can also be requested directly through the app or via
            email.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Contact Us
          </h2>
          <p style={{ marginTop: 12 }}>
            If you have any questions or concerns about this Privacy Policy,
            please contact us at:
          </p>
          <p style={{ marginTop: 8 }}>
            📧{" "}
            <a
              href="mailto:emberai.dev@gmail.com"
              style={{ color: "#0A3D2C", textDecoration: "underline" }}
            >
              emberai.dev@gmail.com
            </a>
          </p>
          <p style={{ marginTop: 4 }}>
            MSDI Consulting Group, Ulaanbaatar, Mongolia
          </p>
        </section>

        <footer style={{ marginTop: 64, fontSize: 13, color: "#666" }}>
          © {new Date().getFullYear()} MSDI Consulting Group. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
