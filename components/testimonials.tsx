import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "CTO at ScaleUp",
    quote:
      "NexaFlow cut our deployment pipeline from 45 minutes to under 3 minutes. The AI-powered routing is a game changer for our team.",
    rating: 5,
  },
  {
    name: "Marcus Rivera",
    role: "VP Engineering at DataFlow",
    quote:
      "We replaced 6 different tools with NexaFlow. The visual workflow builder alone saved us hundreds of hours in onboarding.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Head of DevOps at CloudNine",
    quote:
      "The analytics dashboard gives us real-time visibility into every workflow. We identified and fixed bottlenecks we didn't even know existed.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Loved by engineering teams worldwide
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {testimonial.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
