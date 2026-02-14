import { Bot, Gauge, Lock, Workflow, Zap, BarChart3 } from "lucide-react"

const FEATURES = [
  {
    icon: Workflow,
    title: "Visual Workflow Builder",
    description:
      "Drag-and-drop interface to design complex automation pipelines without writing a single line of code.",
  },
  {
    icon: Bot,
    title: "AI-Powered Decisions",
    description:
      "Let machine learning models make intelligent routing decisions in real time based on your data patterns.",
  },
  {
    icon: Zap,
    title: "Lightning Fast Execution",
    description:
      "Sub-millisecond task execution with our globally distributed edge infrastructure for maximum performance.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with end-to-end encryption, role-based access control, and audit logging.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Monitor workflow performance, track bottlenecks, and optimize with actionable insights on live dashboards.",
  },
  {
    icon: Gauge,
    title: "99.99% Uptime SLA",
    description:
      "Built on redundant infrastructure with automatic failover to ensure your workflows never stop running.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to automate at scale
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            A comprehensive toolkit designed for teams who want to move fast without
            breaking things.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30 hover:bg-secondary"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-card-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
