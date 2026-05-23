export default function Home() {
  const faqs = [
    {
      q: "How does it connect to my Shopify store?",
      a: "You provide a read-only Shopify API key. We fetch your shipping zones, rates, and conditions — no write access needed."
    },
    {
      q: "What kinds of edge cases can it catch?",
      a: "Weight thresholds, free shipping triggers, zone conflicts, product-tag exclusions, and cart-value cutoffs that behave unexpectedly."
    },
    {
      q: "Is my store data stored on your servers?",
      a: "No. Simulations run in-session. We never persist your product catalog or customer data."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Shopify Ops
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Test complex shipping rules<br />before launch
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Simulate cart combinations — products, quantities, locations — against your live Shopify shipping config. Catch broken rules before customers do.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Testing — $15/mo
        </a>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <div className="border border-[#30363d] rounded-xl p-8 bg-[#161b22] max-w-sm mx-auto text-center">
          <h2 className="text-white font-bold text-xl mb-1">Pro</h2>
          <div className="text-4xl font-bold text-[#58a6ff] mb-1">$15<span className="text-base font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to ship with confidence</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Connect unlimited Shopify stores",
              "Simulate 500+ cart scenarios/month",
              "Zone conflict detection",
              "Weight & value threshold testing",
              "CSV export of test results",
              "Email alerts on rule changes"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-white font-bold text-2xl text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
