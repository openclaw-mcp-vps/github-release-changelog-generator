export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          GitHub-native changelog automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-generate changelogs<br />from commit messages
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your GitHub repos, pick a release range, and get a polished customer-facing changelog in seconds — powered by conventional commit parsing and AI categorization.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-7 py-3 rounded-lg transition-colors"
          >
            Start for $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-7 py-3 rounded-lg transition-colors"
          >
            Learn more
          </a>
        </div>
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-2 text-xs text-[#8b949e]">changelog-preview.md</span>
          </div>
          <div className="text-sm font-mono space-y-2">
            <p className="text-[#3fb950] font-semibold">## v2.4.0 — June 2025</p>
            <p className="text-[#58a6ff]">### ✨ New Features</p>
            <p className="text-[#c9d1d9]">- Added dark mode support across all dashboard views</p>
            <p className="text-[#c9d1d9]">- Introduced CSV export for usage reports</p>
            <p className="text-[#58a6ff]">### 🐛 Bug Fixes</p>
            <p className="text-[#c9d1d9]">- Fixed pagination on the billing history page</p>
            <p className="text-[#58a6ff]">### 🔧 Improvements</p>
            <p className="text-[#c9d1d9]">- Reduced API response time by 40%</p>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🔗", title: "GitHub OAuth", desc: "One-click connect to any repo you own or collaborate on" },
            { icon: "🤖", title: "AI Categorization", desc: "Commits sorted into features, fixes, and improvements automatically" },
            { icon: "📋", title: "Custom Templates", desc: "Export Markdown, HTML, or plain text — your brand, your format" }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="text-white font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited repositories",
              "Unlimited changelog generations",
              "AI-powered commit categorization",
              "Markdown, HTML & plain text export",
              "Custom changelog templates",
              "GitHub OAuth — no token setup"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started — $19/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does it connect to GitHub?",
              a: "You authenticate via GitHub OAuth. We request read access to your repositories and commit history — no personal access tokens to manage."
            },
            {
              q: "What commit formats are supported?",
              a: "We parse Conventional Commits (feat:, fix:, chore:, etc.) and use AI to categorize non-standard messages, so messy histories still produce clean changelogs."
            },
            {
              q: "Can I customize the output format?",
              a: "Yes. Choose from built-in templates or define your own. Export as Markdown, HTML, or plain text and paste directly into your docs, Notion, or release notes."
            }
          ].map((item) => (
            <div key={item.q} className="border border-[#21262d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} ChangelogAI. All rights reserved.
      </footer>
    </main>
  )
}
