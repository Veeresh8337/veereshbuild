export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  publishedAtIso: string;
  image: string;
  imageAlt: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  tags: string[];
}

export const publishedBlogPosts: BlogPostMeta[] = [
  {
    slug: "ai-agents-architecture",
    title:
      "Building Production-Ready AI Agents: Architecture, Challenges, and Lessons from Real Projects",
    description:
      "An engineering guide on multi-agent systems, the Model Context Protocol (MCP), hybrid memory design, schema-validated tool calling, and production observability.",
    category: "AI Engineering",
    readTime: "12 min read",
    publishedAt: "July 12, 2026",
    publishedAtIso: "2026-07-12",
    image: "/blog/ai_agents_hero.png",
    imageAlt: "Architectural diagram visualization for production AI agent pipelines",
    author: {
      name: "Veeresh Hindiholi",
      role: "Founder & Principal Product Engineer",
      image: "/veeresh-enfield.jpg",
    },
    tags: ["AI Engineering", "MCP", "LangGraph", "System Design"],
  },
];
