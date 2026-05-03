import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "ChangelogAI – Auto-generate changelogs from GitHub commits",
  description: "Connect GitHub, analyze commits between releases, and generate beautiful customer-facing changelogs automatically. Built for SaaS teams who ship fast."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="13dc6702-043f-489b-a69d-5d1d7408b45a"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
