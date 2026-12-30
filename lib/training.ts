export const trainingCategoryFilters = [
  "All",
  "Agentic AI",
  "Generative AI",
  "Microsoft",
  "Google Cloud",
  "Copilot",
  "Automation",
  "Cloud",
] as const;

export type TrainingCategoryFilter =
  (typeof trainingCategoryFilters)[number];

export type TrainingCategory = Exclude<TrainingCategoryFilter, "All">;

export type TrainingOffering = {
  id: string;
  title: string;
  description: string;
  categories: TrainingCategory[];
  tags: string[];
  topics: string[];
  level?: string;
  featured: boolean;
};

export const featuredTraining: TrainingOffering[] = [
  {
    id: "building-ai-agents-microsoft-foundry",
    title: "Building AI Agents with Microsoft Foundry",
    description:
      "Design, build, test and deploy production-ready AI agents using Microsoft Foundry Agent Service and the Microsoft Agent Framework.",
    categories: ["Agentic AI", "Microsoft", "Cloud"],
    tags: ["Microsoft Foundry", "Agentic AI", "Hands-on"],
    topics: [
      "Agent architecture",
      "Foundry Agent Service",
      "Instructions and tools",
      "Agent state and context",
      "Custom tools",
      "Agent evaluation",
      "Deployment and monitoring",
    ],
    featured: true,
  },
  {
    id: "multi-agent-systems-agent-framework",
    title: "Multi-Agent AI Systems with Microsoft Agent Framework",
    description:
      "Build collaborative AI systems where specialized agents plan, delegate, execute, review and improve complex tasks.",
    categories: ["Agentic AI", "Microsoft", "Cloud"],
    tags: ["Multi-Agent", "Architecture", "Advanced"],
    topics: [
      "Multi-agent architecture",
      "Agent orchestration",
      "Connected agents",
      "Sequential and parallel workflows",
      "Agent handoffs",
      "Shared context",
      "Enterprise deployment patterns",
    ],
    level: "Advanced",
    featured: true,
  },
  {
    id: "mcp-a2a-enterprise-agents",
    title: "MCP & A2A for Enterprise AI Agents",
    description:
      "Build interoperable AI agent systems using Model Context Protocol (MCP) and Agent2Agent (A2A).",
    categories: ["Agentic AI", "Cloud"],
    tags: ["MCP", "A2A", "Interoperability"],
    topics: [
      "Model Context Protocol",
      "MCP clients, servers and tools",
      "Tool discovery",
      "Agent2Agent",
      "Agent discovery",
      "Remote-agent communication",
      "Security considerations",
    ],
    level: "Advanced",
    featured: true,
  },
  {
    id: "generative-ai-microsoft-foundry",
    title: "Generative AI Applications with Microsoft Foundry",
    description:
      "Build enterprise generative AI applications with models and development capabilities available through Microsoft Foundry.",
    categories: ["Generative AI", "Microsoft", "Cloud"],
    tags: ["Microsoft Foundry", "Generative AI", "Developers"],
    topics: [
      "Model selection",
      "Foundry SDK",
      "Prompt engineering",
      "System instructions",
      "Tool calling",
      "Structured outputs",
      "Model evaluation",
      "Responsible AI",
    ],
    featured: true,
  },
  {
    id: "enterprise-rag-knowledge-ai",
    title: "Enterprise RAG & Knowledge-Augmented AI",
    description:
      "Design grounded AI applications that retrieve, evaluate and use enterprise knowledge reliably.",
    categories: ["Generative AI", "Microsoft", "Cloud"],
    tags: ["RAG", "Azure AI Search", "Enterprise AI"],
    topics: [
      "RAG architecture",
      "Embeddings and chunking",
      "Vector and hybrid search",
      "Azure AI Search",
      "Enterprise grounding",
      "Retrieval evaluation",
    ],
    featured: true,
  },
  {
    id: "agent-evaluation-monitoring-responsible-ai",
    title: "AI Agent Evaluation, Monitoring & Responsible AI",
    description:
      "Evaluate whether AI agents are reliable, measurable and production-ready before deploying them into enterprise environments.",
    categories: ["Agentic AI", "Generative AI", "Cloud"],
    tags: ["AgentOps", "Evaluation", "Governance"],
    topics: [
      "Evaluation datasets",
      "Groundedness and answer relevance",
      "Task success",
      "Agent tracing",
      "Latency and token usage",
      "LLM cost monitoring",
      "Responsible AI",
      "Continuous improvement",
    ],
    featured: true,
  },
  {
    id: "copilot-studio-autonomous-agents",
    title: "Microsoft Copilot Studio & Autonomous Agents",
    description:
      "Build business-focused AI agents with Microsoft Copilot Studio, from conversational experiences to autonomous workflows.",
    categories: ["Microsoft", "Copilot", "Automation"],
    tags: ["Copilot Studio", "Low-Code AI", "Automation"],
    topics: [
      "Copilot Studio fundamentals",
      "Agent design",
      "Knowledge sources",
      "Topics and instructions",
      "Actions and connectors",
      "Autonomous capabilities",
      "Governance",
    ],
    featured: true,
  },
  {
    id: "microsoft-365-copilot-agents",
    title: "Microsoft 365 Copilot & Agents",
    description:
      "Understand how Microsoft 365 Copilot and AI agents can extend knowledge work and automate enterprise workflows.",
    categories: ["Microsoft", "Copilot", "Automation"],
    tags: ["Microsoft 365", "Copilot", "Business AI"],
    topics: [
      "Microsoft 365 Copilot architecture",
      "Agents and enterprise knowledge",
      "Extending Copilot",
      "Microsoft 365 integration",
      "Business scenarios",
      "Adoption and governance",
    ],
    featured: true,
  },
  {
    id: "github-copilot-engineering-teams",
    title: "GitHub Copilot for Developers & Engineering Teams",
    description:
      "Use GitHub Copilot throughout the software development lifecycle while maintaining engineering quality and responsible usage.",
    categories: ["Microsoft", "Copilot"],
    tags: ["GitHub", "AI Development", "Developer Productivity"],
    topics: [
      "Copilot fundamentals",
      "Prompting techniques",
      "Code generation and explanation",
      "Refactoring",
      "Unit testing",
      "Copilot Chat",
      "Engineering workflows",
      "Enterprise adoption and responsible use",
    ],
    featured: true,
  },
  {
    id: "google-cloud-agent-development-kit",
    title: "Google Cloud Agent Development Kit",
    description:
      "Build and deploy AI agents using Google's Agent Development Kit and Gemini-powered agent technologies.",
    categories: ["Google Cloud", "Agentic AI", "Cloud"],
    tags: ["Google ADK", "Agentic AI", "Google Cloud"],
    topics: [
      "Google ADK architecture",
      "Agent design and tools",
      "Agent workflows",
      "Gemini models",
      "Agent Engine",
      "MCP",
      "Deployment and evaluation",
      "Production considerations",
    ],
    featured: true,
  },
  {
    id: "generative-ai-gemini-vertex-ai",
    title: "Generative AI with Gemini & Vertex AI",
    description:
      "Develop enterprise generative AI applications using Gemini and Vertex AI.",
    categories: ["Google Cloud", "Generative AI", "Cloud"],
    tags: ["Google Cloud", "Gemini", "Vertex AI"],
    topics: [
      "Gemini",
      "Vertex AI",
      "Prompt engineering",
      "Function and tool calling",
      "Model Garden",
      "RAG and enterprise search",
      "Model evaluation",
      "Multimodal AI",
    ],
    featured: true,
  },
  {
    id: "power-platform-automation-ai-agents",
    title: "Power Platform Automation & AI Agents",
    description:
      "Automate enterprise processes using Microsoft Power Platform, intelligent workflows and AI agents.",
    categories: ["Microsoft", "Automation", "Copilot"],
    tags: ["Power Platform", "Power Automate", "Power Apps"],
    topics: [
      "Power Automate and Power Apps",
      "Dataverse",
      "Custom connectors and APIs",
      "Desktop automation / RPA",
      "AI-powered workflows",
      "Agent-powered automation",
      "Monitoring and governance",
    ],
    featured: true,
  },
];

export const additionalTrainingGroups = [
  {
    title: "Azure Architecture & Cloud",
    topics: [
      "Azure Fundamentals",
      "Azure Well-Architected Framework",
      "Cloud Adoption Framework",
      "Identity & Governance",
      "Azure Networking",
      "Compute & Storage",
      "High Availability",
      "Disaster Recovery",
      "Azure Functions",
      "Cost optimization",
    ],
  },
  {
    title: "AI Engineering",
    topics: [
      "Computer Vision",
      "Document Intelligence",
      "Content Understanding",
      "Natural Language Processing",
      "Speech AI",
      "Azure AI Search",
      "Machine Learning Fundamentals",
    ],
  },
  {
    title: "Dynamics 365 Business Central",
    topics: [
      "Business Central Development with AL",
      "APIs & Integration",
      "Power Platform Integration",
      "Azure DevOps / CI/CD",
      "Automated Testing",
      "Extension Development",
      "Reporting",
      "Administration",
    ],
  },
] as const;

export const trainingCredentials = [
  {
    organization: "Microsoft",
    name: "Microsoft Certified Trainer (MCT)",
  },
  {
    organization: "Microsoft Certified",
    name: "Agentic AI Business Solutions Architect Expert",
  },
  {
    organization: "Microsoft Certified",
    name: "Azure AI Engineer Associate",
  },
  {
    organization: "GitHub",
    name: "GitHub Copilot Certified",
  },
  {
    organization: "Google Cloud",
    name: "Professional Machine Learning Engineer",
  },
  {
    organization: "Google Cloud",
    name: "Generative AI Leader",
  },
  {
    organization: "Microsoft",
    name: "Frontier Transformation Engineer",
  },
] as const;
