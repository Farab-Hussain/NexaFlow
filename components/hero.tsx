import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const TRUSTED_BY = [
  "Acme Corp",
  "Globex",
  "Initech",
  "Umbrella",
  "Stark Industries",
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Glow effect */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" />
          <span>AI-Powered Workflow Automation</span>
        </div>

        <h1 className="mx-auto mt-8 max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Build faster. Ship smarter.{" "}
          <span className="text-primary">Automate everything.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          NexaFlow empowers teams to automate complex workflows with AI.
          Reduce manual work by 80% and ship products 3x faster with intelligent
          pipeline orchestration.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 text-sm">
            Start Free Trial
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="text-sm text-foreground">
            Watch Demo
          </Button>
        </div>

        <div className="mt-20">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Trusted by teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {TRUSTED_BY.map((name) => (
              <span
                key={name}
                className="text-sm font-medium text-muted-foreground/60"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
