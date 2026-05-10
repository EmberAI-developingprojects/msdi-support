"use client";

import { useRouter } from "next/navigation";

export default function TermsPage() {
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
          Terms of Service
        </h1>

        <p style={{ marginTop: 12, color: "#555", fontSize: 14 }}>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section style={{ marginTop: 32, lineHeight: 1.7, fontSize: 15 }}>
          <p>
            By using Click4jobs by MSDI, you agree to these Terms of Service.
            Please read them carefully.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Use of the App
          </h2>
          <p style={{ marginTop: 12 }}>
            You must be at least 16 years old to use Click4jobs. You agree to
            provide accurate information when registering and to keep your
            account credentials secure. Each user may register one account per
            role (job seeker or employer).
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            User Content
          </h2>
          <p style={{ marginTop: 12 }}>
            You retain ownership of content you submit (resumes, job postings,
            applications). By submitting content, you grant Click4jobs a
            non-exclusive license to display and process it for the purpose of
            operating the service.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Prohibited Activities
          </h2>
          <ul style={{ marginTop: 12, paddingLeft: 20, lineHeight: 1.7 }}>
            <li>Posting false, misleading, or fraudulent information</li>
            <li>Discriminatory job postings</li>
            <li>Spamming or harassing other users</li>
            <li>Attempting to access other users&apos; accounts</li>
            <li>Reverse engineering or scraping the app</li>
          </ul>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Termination
          </h2>
          <p style={{ marginTop: 12 }}>
            We reserve the right to suspend or terminate accounts that violate
            these terms. You may delete your account at any time through the
            app or by contacting support.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Disclaimer
          </h2>
          <p style={{ marginTop: 12 }}>
            Click4jobs is provided &quot;as is&quot; without warranties. We do not
            guarantee employment outcomes or the accuracy of content posted by
            users.
          </p>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0A3D2C" }}>
            Contact
          </h2>
          <p style={{ marginTop: 12 }}>
            For questions about these terms, email{" "}
            <a
              href="mailto:emberai.dev@gmail.com"
              style={{ color: "#0A3D2C", textDecoration: "underline" }}
            >
              emberai.dev@gmail.com
            </a>
          </p>
        </section>

        <footer style={{ marginTop: 64, fontSize: 13, color: "#666" }}>
          © {new Date().getFullYear()} MSDI Consulting Group. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
