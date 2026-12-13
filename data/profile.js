// All the text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Razi ur Rehman",
  role: "Full Stack Developer",
  location: "Islamabad, Pakistan",
  email: "razirao593@gmail.com",
  github: "trio191",
  linkedin: "", // add your LinkedIn URL here, e.g. "https://www.linkedin.com/in/your-name"
  cv: "/Razi-ur-Rehman-CV.pdf", // put the PDF in the public/ folder with this name
  headline: "I build web apps that put AI to work for real businesses.",
  intro:
    "Computer Science graduate (2026) working with Next.js, React, FastAPI and Laravel. Lately most of my time goes into adding LLM features to products people actually use, like a WhatsApp assistant for small businesses and a CRM for car dealerships.",
  currently: "Building JARVIS, a WhatsApp AI assistant for small businesses",
};

export const services = [
  {
    title: "Full stack web apps",
    text: "From database design and REST APIs to the frontend and deployment. Mostly Next.js with a FastAPI or Laravel backend.",
  },
  {
    title: "AI integrations",
    text: "Chatbots and assistants built on LLM APIs, trained on a business's own info so the answers stay on topic.",
  },
  {
    title: "Automation",
    text: "Background jobs, scheduled reminders and email workflows that take routine work off people's plates.",
  },
];

export const projects = [
  {
    name: "DSOS",
    tagline: "Dealership Sales CRM",
    text: "A CRM that helps car dealerships track customers and deals through a 12-stage sales pipeline. Role-based access, a rule engine that suggests each deal's next step, and background reminders and emails.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Celery", "Redis"],
    note: "Built with one other developer",
    link: "",
  },
  {
    name: "JARVIS",
    tagline: "WhatsApp AI Assistant",
    text: "Replies to customers on a business's WhatsApp number using an LLM. Each business gets a dashboard to add its details, products and FAQs, and can test replies before going live.",
    stack: ["Next.js", "Node.js", "FastAPI", "Groq (Llama)"],
    note: "In progress",
    link: "https://github.com/trio191/Jarvis",
  },
  {
    name: "Baba Mast Atta Chakki",
    tagline: "Online Store",
    text: "An online store for a local flour mill in Sahiwal, with product options, cart, multi-step checkout and an admin panel where the owner manages products, orders and offers.",
    stack: ["Laravel", "MySQL", "Tailwind CSS", "Alpine.js"],
    note: "Client project",
    link: "",
  },
  {
    name: "AddBazar",
    tagline: "Final Year Project",
    text: "An online ads marketplace for Pakistan with separate panels for admins, business owners and vendors, including ad posting and admin approval of listings.",
    stack: ["PHP", "MySQL", "Bootstrap"],
    note: "University, 2025 - 2026",
    link: "",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Python (FastAPI)", "Node.js", "PHP (Laravel)", "REST APIs"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "Redis", "SQLAlchemy", "Firebase"] },
  { group: "AI", items: ["LLM APIs (Groq, OpenAI)", "Prompt engineering", "Chatbots", "RAG basics"] },
  { group: "Tools", items: ["Git", "GitHub", "Celery", "Vercel", "Railway", "Hostinger"] },
];

export const education = {
  degree: "BS Computer Science",
  school: "Arid Agriculture University Rawalpindi",
  year: "2026",
  extra: "CGPA 3.28",
  courses: [
    "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents (Udemy)",
    "Generative AI for Leaders (Udemy)",
  ],
};
