const TOOLS = [
  {
    name: "PH Payment Gateway Fee Comparator",
    href: "https://tools.justbecause.ph/ph-payment-fees",
    description:
      "Compare PayMongo, Xendit, Maya Business, HitPay, and Dragonpay with 12% VAT-on-fee math and webhook specs.",
  },
  {
    name: "GCPing — Region Latency & Pricing",
    href: "https://tools.justbecause.ph/gcping",
    description:
      "Live browser RTT alongside real Cloud Run, Cloud SQL, and egress pricing across 26 Google Cloud regions.",
  },
  {
    name: "GCP Billing CSV Waste Explainer",
    href: "https://tools.justbecause.ph/gcp-bill",
    description:
      "Drop a billing export in your browser to decode cryptic SKUs and generate gcloud cleanup commands.",
  },
  {
    name: "Docker Compose Cloud Cost Auditor",
    href: "https://tools.justbecause.ph/compose-cost",
    description:
      "Price a docker-compose.yml across Cloud Run, DigitalOcean, and Railway with a production-readiness audit.",
  },
  {
    name: "PostgreSQL Schema & Index Auditor",
    href: "https://tools.justbecause.ph/pg-audit",
    description:
      "Catch unindexed foreign keys and unsafe column types across Prisma, Drizzle, and pg_dump DDL.",
  },
];

export default function ToolsLedger() {
  return (
    <section id="tools" className="border-y border-line bg-mist/60 py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-[2.75rem]">
            Built in-house, free to use
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">
            Small engineering utilities we use on client work. Everything runs in your browser with
            zero logins or API keys.
          </p>
          <a
            href="https://tools.justbecause.ph"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-plum underline decoration-plum/30 underline-offset-[6px] transition-colors duration-150 hover:text-berry hover:decoration-berry"
          >
            Open all tools <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="border-t border-line lg:col-span-8">
          {TOOLS.map((tool) => (
            <li key={tool.href} className="border-b border-line">
              <a
                href={tool.href}
                className="group flex items-baseline justify-between gap-6 py-6 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-plum sm:text-2xl">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-ink/70">
                    {tool.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-xl font-semibold text-plum transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-berry"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
