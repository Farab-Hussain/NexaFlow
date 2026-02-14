interface ChatMessage {
  role: string
  parts?: { type: string; text: string }[]
}

interface KnowledgeEntry {
  keywords: string[]
  response: string
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ["feature", "what can", "capabilities", "offer", "do you do", "what does"],
    response:
      "NexaFlow offers 6 powerful features:\n\n1. Visual Workflow Builder - Drag-and-drop interface to design pipelines without code.\n2. AI-Powered Decisions - ML models for intelligent real-time routing.\n3. Lightning Fast Execution - Sub-millisecond tasks on globally distributed edge infra.\n4. Enterprise Security - SOC 2 Type II, E2E encryption, RBAC, and audit logging.\n5. Real-Time Analytics - Live dashboards for monitoring and optimization.\n6. 99.99% Uptime SLA - Redundant infrastructure with automatic failover.\n\nWant to know more about any specific feature?",
  },
  {
    keywords: ["price", "pricing", "cost", "plan", "subscription", "how much", "free"],
    response:
      "We have 3 plans to fit every team:\n\nStarter (Free forever) - Up to 5 workflows, 1,000 executions/month, community support, basic analytics.\n\nPro ($49/month) - Unlimited workflows, 50,000 executions/month, priority support, advanced analytics, AI routing, and custom integrations.\n\nEnterprise (Custom) - Everything in Pro plus unlimited executions, a dedicated support engineer, SSO & SAML, custom SLAs, and on-premise deployment.\n\nWould you like to get started with one of these plans?",
  },
  {
    keywords: ["fast", "speed", "performance", "quick", "latency", "execution"],
    response:
      "NexaFlow is built for speed! Our Lightning Fast Execution engine delivers sub-millisecond task execution powered by a globally distributed edge infrastructure. Our customers have seen dramatic improvements - for example, Sarah Chen (CTO at ScaleUp) cut their deployment pipeline from 45 minutes to under 3 minutes. That's a 15x improvement!",
  },
  {
    keywords: ["security", "secure", "encryption", "soc", "compliance", "safe"],
    response:
      "Security is a top priority at NexaFlow. We offer:\n\n- SOC 2 Type II certification\n- End-to-end encryption for all data\n- Role-Based Access Control (RBAC)\n- Comprehensive audit logging\n- SSO & SAML support (Enterprise plan)\n- On-premise deployment option (Enterprise plan)\n\nYour data and workflows are always protected.",
  },
  {
    keywords: ["testimonial", "review", "customer", "who uses", "case study"],
    response:
      "Our customers love NexaFlow! Here's what they say:\n\nSarah Chen, CTO at ScaleUp: \"NexaFlow cut our deployment pipeline from 45 minutes to under 3 minutes.\"\n\nMarcus Rivera, VP Engineering at DataFlow: \"We replaced 6 different tools with NexaFlow. The unified platform saves us hours every week.\"\n\nPriya Sharma, Head of DevOps at CloudNine: \"The analytics dashboard gives us real-time visibility into every workflow.\"\n\nWe're trusted by Acme Corp, Globex, Initech, Umbrella, and Stark Industries.",
  },
  {
    keywords: ["support", "help", "contact", "sales", "talk", "demo", "reach"],
    response:
      "We'd love to help! Here's how you can reach us:\n\n- For sales inquiries, click the \"Contact Sales\" button on our website.\n- For technical support, check out our Documentation or API Reference.\n- Pro plan users get priority support.\n- Enterprise plan users get a dedicated support engineer.\n\nIs there something specific I can help you with right now?",
  },
  {
    keywords: ["analytics", "dashboard", "monitor", "tracking", "insight"],
    response:
      "NexaFlow's Real-Time Analytics feature gives you live dashboards to monitor performance, track bottlenecks, and optimize your workflows. You get full visibility into every execution, helping you make data-driven decisions. Basic analytics are included in our free Starter plan, while advanced analytics are available in Pro and Enterprise plans.",
  },
  {
    keywords: ["workflow", "automation", "automate", "builder", "pipeline", "no-code", "drag"],
    response:
      "Our Visual Workflow Builder lets you design complex automation pipelines with a simple drag-and-drop interface - no code required! Combined with AI-Powered Decisions, your workflows can make intelligent routing choices in real time. Teams using NexaFlow reduce manual work by 80% and ship products 3x faster.",
  },
  {
    keywords: ["enterprise", "large", "organization", "custom", "on-premise", "sso", "saml"],
    response:
      "Our Enterprise plan is designed for large organizations with custom needs. It includes everything in Pro, plus:\n\n- Unlimited executions\n- Dedicated support engineer\n- SSO & SAML authentication\n- Custom SLAs\n- On-premise deployment option\n\nPricing is customized to your needs. Click \"Contact Sales\" to get a personalized quote!",
  },
  {
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greet"],
    response:
      "Hello! Welcome to NexaFlow. I'm NexaBot, your AI assistant. I can help you learn about our features, pricing, security, and more. What would you like to know?",
  },
  {
    keywords: ["thank", "thanks", "appreciate", "awesome", "great", "cool"],
    response:
      "You're welcome! If you have any more questions about NexaFlow, feel free to ask. I'm here to help!",
  },
  {
    keywords: ["compare", "versus", "vs", "competitor", "alternative", "better"],
    response:
      "NexaFlow stands out from the competition in several ways:\n\n- All-in-one platform that replaces 6+ separate tools (just ask Marcus Rivera at DataFlow!)\n- Sub-millisecond execution on edge infrastructure\n- AI-powered intelligent routing (not just basic automation)\n- Free Starter plan to get started with no commitment\n- 99.99% uptime SLA\n\nWould you like to try NexaFlow for free and see the difference yourself?",
  },
]

const DEFAULT_RESPONSE =
  "Thanks for your question! I can help you with information about NexaFlow's features, pricing, security, analytics, workflow automation, and more. Could you try rephrasing your question, or pick one of these topics? You can also click \"Contact Sales\" on our website for personalized assistance."

function getHardcodedResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase()

  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response
    }
  }

  return DEFAULT_RESPONSE
}

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json()

  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")
  const userText =
    lastUserMessage?.parts
      ?.filter((p) => p.type === "text")
      .map((p) => p.text)
      .join("") || ""

  const reply = getHardcodedResponse(userText)

  // Simulate slight delay for natural feel
  await new Promise((resolve) => setTimeout(resolve, 400))

  return Response.json({
    role: "assistant",
    content: reply,
  })
}
