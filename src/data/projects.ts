export type ArchitectureEvidence =
  | "repo-confirmed"
  | "conceptual-target"
  | "unavailable";

export type ArchitectureNodeKind =
  | "client"
  | "service"
  | "data"
  | "external"
  | "runtime"
  | "output";

export type ArchitectureNode = {
  id: string;
  label: string;
  detail: string;
  kind: ArchitectureNodeKind;
};

export type ArchitectureStep = {
  from: string;
  to: string;
  label: string;
  type: "request" | "response" | "event" | "local";
};

export type ArchitectureScenario = {
  id: string;
  label: string;
  description: string;
  nodes: ArchitectureNode[];
  steps: ArchitectureStep[];
};

export type ProjectArchitecture = {
  evidence: ArchitectureEvidence;
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl?: string;
  unavailableReason?: string;
  scenarios: ArchitectureScenario[];
};

export type ProjectLink = {
  label: string;
  url: string;
  kind: "live" | "store" | "github" | "web" | "backend" | "ios";
  private?: boolean;
};

export type ProjectType = {
  id: number;
  title: string;
  category: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  demo?: string;
  links?: ProjectLink[];
  color: string;
  image: string;
  page_cover: string;
  back_page_cover: string;
  video?: string;
  videoPoster?: string;
  architecture: ProjectArchitecture;
};

export const PROJECTS: ProjectType[] = [
  {
    id: 1,
    title: "QuizKen",
    category: "WEB APP",
    description:
      "A modern quiz and vocabulary flashcard platform with a dynamic 3D interface. Achieved 5,000+ monthly visits and 200+ registered users.",
    tags: [
      "React 18",
      "TypeScript",
      "Supabase",
      "GSAP",
      "Framer Motion",
      "SEPAY",
    ],
    demo: "https://www.quizken.com/",
    color: "bg-brand-blue",
    image: "/quizken-preview-unified.png",
    page_cover: "/quizken-preview.png",
    back_page_cover: "/back_page_cover_2.png",
    architecture: {
      evidence: "unavailable",
      title: "Private system architecture",
      summary:
        "Technical implementation details for this production system are not publicly disclosed.",
      sourceLabel: "Private implementation",
      unavailableReason:
        "The production architecture and implementation repository for this project are private.",
      scenarios: [],
    },
  },
  {
    id: 2,
    title: "Checked",
    category: "MULTI-PLATFORM",
    subtitle: "iOS 18 SwiftUI · Next.js 15 PWA · Spring Boot 4",
    description:
      "A Locket-inspired lifestyle, expense, and nutrition tracker crafted in an Oat Milk & Matcha Glow design system. Snap 1:1 receipts or meals for Gemini AI Vision parsing, track daily streaks and cashflow, and chat with friends in real time across iOS Native and Web PWA.",
    highlights: [
      "iOS 18 Swift 6",
      "Next.js 15 PWA",
      "Spring Boot 4",
      "Gemini AI Vision",
    ],
    tags: [
      "SwiftUI",
      "Next.js 15",
      "Spring Boot 4",
      "Java 21",
      "PostgreSQL",
      "Gemini Vision",
      "STOMP WebSocket",
      "Appwrite / Garage S3",
      "Redis",
    ],
    demo: "https://github.com/khanhnkq/checked-nextjs",
    links: [
      {
        label: "Web Repo",
        url: "https://github.com/khanhnkq/checked-nextjs",
        kind: "web",
      },
      {
        label: "Backend Repo",
        url: "https://github.com/khanhnkq/checked-backend",
        kind: "backend",
      },
      {
        label: "iOS Native (Private)",
        url: "https://github.com/khanhnkq/checked-ios-native",
        kind: "ios",
        private: true,
      },
    ],
    color: "bg-brand-yellow",
    image: "/checked-preview.png",
    page_cover: "/checked-preview.png",
    back_page_cover: "/back_page_cover_1.png",
    video: "/videos/checked-demo.mp4",
    videoPoster: "/videos/checked-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Multi-platform capture & sync",
      summary:
        "iOS 18 SwiftUI and Next.js 15 PWA share a Spring Boot 4 backend, pairing Gemini AI Vision receipt/meal parsing with Appwrite/S3 media and STOMP WebSocket chat.",
      sourceLabel: "Verified from Checked repos",
      sourceUrl: "https://github.com/khanhnkq/checked-backend",
      scenarios: [
        {
          id: "ai-capture-sync",
          label: "AI capture & feed",
          description:
            "A 1:1 meal or receipt capture is parsed by Gemini Vision, uploaded to Appwrite/S3 storage, and persisted into PostgreSQL for friends.",
          nodes: [
            {
              id: "client",
              label: "iOS / Web PWA",
              detail: "1:1 camera viewfinder",
              kind: "client",
            },
            {
              id: "gemini",
              label: "Gemini Vision",
              detail: "OCR receipt & food kcal",
              kind: "external",
            },
            {
              id: "api",
              label: "Spring Boot 4",
              detail: "JWT + Bucket4j + MapStruct",
              kind: "service",
            },
            {
              id: "storage",
              label: "Appwrite / S3",
              detail: "1080px WebP + thumbnails",
              kind: "data",
            },
            {
              id: "postgres",
              label: "PostgreSQL + Redis",
              detail: "Expenses, meals & cache",
              kind: "data",
            },
            {
              id: "feed",
              label: "Friends feed",
              detail: "Synced moments & streaks",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "client",
              to: "gemini",
              label: "Analyze photo",
              type: "request",
            },
            {
              from: "gemini",
              to: "api",
              label: "Structured JSON",
              type: "response",
            },
            {
              from: "api",
              to: "storage",
              label: "Upload media",
              type: "request",
            },
            {
              from: "storage",
              to: "postgres",
              label: "Persist record",
              type: "local",
            },
            {
              from: "postgres",
              to: "feed",
              label: "Feed update",
              type: "event",
            },
          ],
        },
        {
          id: "stomp-chat-friends",
          label: "Realtime STOMP chat",
          description:
            "Friends connect over /ws-chat with JWT handshake to exchange messages, unread counts, and QR-verified friendship invites.",
          nodes: [
            {
              id: "iosweb",
              label: "iOS / Web client",
              detail: "SockJS / native WS",
              kind: "client",
            },
            {
              id: "ws",
              label: "STOMP broker",
              detail: "/ws-chat + JWT auth",
              kind: "runtime",
            },
            {
              id: "service",
              label: "Chat & Friend svc",
              detail: "QR invites + rooms",
              kind: "service",
            },
            {
              id: "db",
              label: "PostgreSQL + AMQP",
              detail: "History + async jobs",
              kind: "data",
            },
            {
              id: "peer",
              label: "Friend device",
              detail: "Typing, unread & messages",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "iosweb",
              to: "ws",
              label: "STOMP SEND",
              type: "request",
            },
            {
              from: "ws",
              to: "service",
              label: "Validate + route",
              type: "local",
            },
            {
              from: "service",
              to: "db",
              label: "Save + enqueue",
              type: "request",
            },
            {
              from: "db",
              to: "peer",
              label: "Push frame",
              type: "event",
            },
          ],
        },
      ],
    },
  },
  {
    id: 3,
    title: "Feedi",
    category: "FULLSTACK",
    subtitle: "Open-Source Self-Hosted Frame.io Alternative",
    description:
      "Self-hosted video review, frame-accurate timecode annotation, and client approval workspace built for creative teams. Supports side-by-side version stacks, password-protected no-login share links, direct S3/Garage multipart uploads, and zero-inbound-port Cloudflare Tunnel ingress.",
    highlights: ["Apache 2.0", "338+ Tests", "HLS Transcoding", "Live Demo"],
    tags: [
      "Next.js 15",
      "FastAPI",
      "PostgreSQL 17",
      "Valkey",
      "RabbitMQ",
      "Celery + FFmpeg",
      "Garage S3",
      "Cloudflare Tunnel",
      "Remotion",
    ],
    demo: "https://feedi.quizken.com",
    links: [
      {
        label: "Live App",
        url: "https://feedi.quizken.com",
        kind: "live",
      },
      {
        label: "GitHub",
        url: "https://github.com/khanhnkq/feed.io",
        kind: "github",
      },
    ],
    color: "bg-brand-blue",
    image: "/feedi-preview.jpg",
    page_cover: "/feedi-preview.jpg",
    back_page_cover: "/back_page_cover_2.png",
    video: "/videos/feedi-demo.mp4",
    videoPoster: "/videos/feedi-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Self-hosted video review pipeline",
      summary:
        "Cloudflare Tunnel fronts Next.js 15 and a FastAPI modular monolith, routing multipart 4K uploads directly to Garage S3 and FFmpeg HLS workers via RabbitMQ.",
      sourceLabel: "Verified from feed.io source",
      sourceUrl: "https://github.com/khanhnkq/feed.io",
      scenarios: [
        {
          id: "multipart-hls",
          label: "Multipart upload & HLS",
          description:
            "Large source cuts upload directly to Garage S3 via presigned multipart URLs, then RabbitMQ triggers Celery + FFmpeg HLS transcoding.",
          nodes: [
            {
              id: "browser",
              label: "Next.js 15 UI",
              detail: "Chunked uploader",
              kind: "client",
            },
            {
              id: "tunnel",
              label: "Cloudflare Tunnel",
              detail: "Zero inbound ports",
              kind: "runtime",
            },
            {
              id: "api",
              label: "FastAPI monolith",
              detail: "Presigned S3 + tenancy",
              kind: "service",
            },
            {
              id: "garage",
              label: "Garage S3",
              detail: "Source cuts & HLS",
              kind: "data",
            },
            {
              id: "queue",
              label: "RabbitMQ + Celery",
              detail: "Async FFmpeg worker",
              kind: "runtime",
            },
            {
              id: "player",
              label: "HLS player",
              detail: "Adaptive review cut",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "browser",
              to: "tunnel",
              label: "HTTPS ingress",
              type: "request",
            },
            {
              from: "tunnel",
              to: "api",
              label: "Init multipart",
              type: "request",
            },
            {
              from: "api",
              to: "garage",
              label: "Direct S3 upload",
              type: "response",
            },
            {
              from: "garage",
              to: "queue",
              label: "Transcode job",
              type: "event",
            },
            {
              from: "queue",
              to: "player",
              label: "HLS segments",
              type: "response",
            },
          ],
        },
        {
          id: "realtime-review",
          label: "Frame-accurate review",
          description:
            "Timecoded comments and frame sketches persist in row-isolated PostgreSQL 17 and fan out live through Valkey Pub/Sub WebSockets.",
          nodes: [
            {
              id: "reviewer",
              label: "Editor / Client",
              detail: "Share link or workspace",
              kind: "client",
            },
            {
              id: "web",
              label: "Frame Player",
              detail: "Timecode + sketch",
              kind: "client",
            },
            {
              id: "fastapi",
              label: "FastAPI + Auth",
              detail: "Argon2id / RFC 7807",
              kind: "service",
            },
            {
              id: "pg",
              label: "PostgreSQL 17",
              detail: "Row-level tenants",
              kind: "data",
            },
            {
              id: "valkey",
              label: "Valkey Pub/Sub",
              detail: "Cache + rate limit",
              kind: "runtime",
            },
            {
              id: "team",
              label: "Live Workspace",
              detail: "Instant comment sync",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "reviewer",
              to: "web",
              label: "Annotate frame",
              type: "local",
            },
            {
              from: "web",
              to: "fastapi",
              label: "POST comment",
              type: "request",
            },
            {
              from: "fastapi",
              to: "pg",
              label: "Persist",
              type: "request",
            },
            {
              from: "pg",
              to: "valkey",
              label: "Publish event",
              type: "event",
            },
            {
              from: "valkey",
              to: "team",
              label: "WS broadcast",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    title: "ConnectCG",
    category: "SOCIAL PLATFORM",
    subtitle: "Realtime Social Network · AI Moderation & E2EE Chat",
    description:
      "A full-stack social platform featuring real-time posts, groups, friend suggestions, Gemini AI content moderation, and end-to-end encrypted chat powered by Spring Boot 3, PostgreSQL 16, Redis, RabbitMQ, Firebase, and React 19.",
    highlights: [
      "Live Production",
      "Gemini AI Guard",
      "E2EE Chat",
      "Spring Boot 3",
    ],
    tags: [
      "Spring Boot 3",
      "Spring Security",
      "PostgreSQL 16",
      "Redis",
      "RabbitMQ",
      "STOMP WebSocket",
      "Firebase E2EE",
      "React 19",
      "Gemini AI",
    ],
    demo: "https://connect.quizken.com",
    links: [
      {
        label: "Live App",
        url: "https://connect.quizken.com",
        kind: "live",
      },
      {
        label: "Frontend",
        url: "https://github.com/khanhnkq/connectCG",
        kind: "web",
      },
      {
        label: "Backend",
        url: "https://github.com/khanhnkq/connectCG.",
        kind: "backend",
      },
    ],
    color: "bg-brand-white",
    image: "/connect-preview-unified.png",
    page_cover: "/connect-preview.png",
    back_page_cover: "/back_page_cover_4.png",
    video: "/videos/connectcg-demo.mp4",
    videoPoster: "/videos/connectcg-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Social platform architecture",
      summary:
        "Authenticated API requests, Gemini AI moderation, PostgreSQL 16 + Redis + RabbitMQ persistence, realtime STOMP events, and E2EE Firebase chat split into two verified flows.",
      sourceLabel: "Verified from ConnectCG source",
      sourceUrl: "https://github.com/khanhnkq/connectCG.",
      scenarios: [
        {
          id: "publish-post",
          label: "Publish post",
          description:
            "A JWT-authenticated post passes Gemini moderation before persistence and realtime distribution.",
          nodes: [
            {
              id: "react",
              label: "React 19 client",
              detail: "Axios + JWT",
              kind: "client",
            },
            {
              id: "security",
              label: "Spring Security",
              detail: "JWT + OAuth2 filter",
              kind: "service",
            },
            {
              id: "controller",
              label: "Post service",
              detail: "Redis + RabbitMQ",
              kind: "service",
            },
            {
              id: "gemini",
              label: "Gemini 1.5",
              detail: "Content moderation",
              kind: "external",
            },
            {
              id: "database",
              label: "PostgreSQL + MinIO",
              detail: "Post and media",
              kind: "data",
            },
            {
              id: "stomp",
              label: "STOMP socket",
              detail: "Broadcasts update",
              kind: "runtime",
            },
          ],
          steps: [
            {
              from: "react",
              to: "security",
              label: "POST + JWT",
              type: "request",
            },
            {
              from: "security",
              to: "controller",
              label: "Authorized",
              type: "local",
            },
            {
              from: "controller",
              to: "gemini",
              label: "Moderate",
              type: "request",
            },
            {
              from: "gemini",
              to: "database",
              label: "Approved + save",
              type: "response",
            },
            {
              from: "database",
              to: "stomp",
              label: "Post created",
              type: "event",
            },
          ],
        },
        {
          id: "encrypted-chat",
          label: "Encrypted chat",
          description:
            "Message content stays encrypted in Firebase while the Spring Boot backend coordinates conversation metadata and realtime state.",
          nodes: [
            {
              id: "sender",
              label: "Sender",
              detail: "Encrypts message",
              kind: "client",
            },
            {
              id: "firebase",
              label: "Firebase RTDB",
              detail: "Encrypted payload",
              kind: "data",
            },
            {
              id: "backend",
              label: "Spring API",
              detail: "Updates metadata",
              kind: "service",
            },
            {
              id: "database",
              label: "PostgreSQL 16",
              detail: "Conversation state",
              kind: "data",
            },
            {
              id: "socket",
              label: "STOMP socket",
              detail: "Unread / typing / seen",
              kind: "runtime",
            },
            {
              id: "receiver",
              label: "Receiver",
              detail: "Decrypts locally",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "sender",
              to: "firebase",
              label: "Encrypted write",
              type: "request",
            },
            {
              from: "firebase",
              to: "backend",
              label: "Message ref",
              type: "event",
            },
            {
              from: "backend",
              to: "database",
              label: "Update state",
              type: "request",
            },
            {
              from: "database",
              to: "socket",
              label: "Realtime status",
              type: "event",
            },
            {
              from: "socket",
              to: "receiver",
              label: "Notify + read",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 5,
    title: "ThauPhim",
    category: "FULLSTACK",
    description:
      "A responsive movie streaming interface for OPhim's API. Features both web and mobile UI (React Native).",
    tags: ["NextJs", "React Native", "TypeScript", "Tailwind"],
    demo: "https://thauphim-neon.vercel.app",
    color: "bg-brand-yellow",
    image: "/thauphim-preview-unified.png",
    page_cover: "/thauphim-preview.jpg",
    back_page_cover: "/back_page_cover_3.png",
    architecture: {
      evidence: "repo-confirmed",
      title: "Streaming request flow",
      summary:
        "A client-side movie request is normalized, resolved to an HLS source, then streamed into the browser player.",
      sourceLabel: "Verified from ThauPhim source",
      sourceUrl: "https://github.com/khanhnkq/ThauPhim",
      scenarios: [
        {
          id: "stream-movie",
          label: "Play movie",
          description:
            "The same OPhim service contract supports the Next.js web client and React Native interface.",
          nodes: [
            {
              id: "viewer",
              label: "Viewer",
              detail: "Selects a title",
              kind: "client",
            },
            {
              id: "client",
              label: "Next.js / RN",
              detail: "Requests movie data",
              kind: "client",
            },
            {
              id: "service",
              label: "Movie service",
              detail: "Axios + normalization",
              kind: "service",
            },
            {
              id: "ophim",
              label: "OPhim API",
              detail: "Metadata + m3u8 URL",
              kind: "external",
            },
            {
              id: "player",
              label: "HLS player",
              detail: "Hls.js / native HLS",
              kind: "runtime",
            },
            {
              id: "video",
              label: "Video element",
              detail: "Streams to viewer",
              kind: "output",
            },
          ],
          steps: [
            { from: "viewer", to: "client", label: "Select", type: "local" },
            {
              from: "client",
              to: "service",
              label: "GET movie",
              type: "request",
            },
            { from: "service", to: "ophim", label: "Fetch", type: "request" },
            { from: "ophim", to: "player", label: "m3u8", type: "response" },
            {
              from: "player",
              to: "video",
              label: "Media segments",
              type: "event",
            },
          ],
        },
      ],
    },
  },
  {
    id: 6,
    title: "Danang's Egov",
    category: "E-GOVERNMENT",
    description:
      "A conceptual e-government portal simulator. Streamlines administrative procedures with real-time tracking and online payments.",
    tags: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "MySQL",
      "WebSocket",
      "Flyway",
      "VNPay",
    ],
    demo: "https://egov-cg.duckdns.org/",
    color: "bg-folder-light",
    image: "/egov-preview-unified.png",
    page_cover: "/egov-preview.png",
    back_page_cover: "/back_page_cover_5.png",
    architecture: {
      evidence: "unavailable",
      title: "Private system architecture",
      summary:
        "Technical implementation details for this production system are not publicly disclosed.",
      sourceLabel: "Private implementation",
      unavailableReason:
        "The production architecture and implementation repository for this project are private.",
      scenarios: [],
    },
  },
  {
    id: 7,
    title: "WonderKids",
    category: "EDUCATION",
    description:
      "An interactive educational platform designed for children to learn about body safety and personal responsibility through 3D elements.",
    tags: ["React", "TypeScript", "Three.js", "Framer Motion", "Gemini API"],
    demo: "https://wonderkids-six.vercel.app/",
    color: "bg-brand-blue",
    image: "/wonderkids-preview-unified.png",
    page_cover: "/wonderkids-preview.png",
    back_page_cover: "/doccleaner-preview.png",
    architecture: {
      evidence: "repo-confirmed",
      title: "AI learning interaction",
      summary:
        "The browser client sends a learning prompt directly to Gemini, parses the response, and falls back to local content when generation fails.",
      sourceLabel: "Verified from WonderKids source",
      sourceUrl: "https://github.com/khanhnkq/WonderKids",
      scenarios: [
        {
          id: "learning-prompt",
          label: "Learning prompt",
          description:
            "Gemini 1.5 Flash returns text or raw JSON that is shaped into an interactive lesson in the UI.",
          nodes: [
            {
              id: "learner",
              label: "Learner",
              detail: "Starts an activity",
              kind: "client",
            },
            {
              id: "react",
              label: "React UI",
              detail: "Builds the prompt",
              kind: "client",
            },
            {
              id: "sdk",
              label: "Gemini SDK",
              detail: "Client-side request",
              kind: "service",
            },
            {
              id: "gemini",
              label: "Gemini 1.5",
              detail: "Generates content",
              kind: "external",
            },
            {
              id: "parser",
              label: "Response parser",
              detail: "Text / raw JSON",
              kind: "runtime",
            },
            {
              id: "lesson",
              label: "Lesson UI",
              detail: "Result or local fallback",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "learner",
              to: "react",
              label: "Interaction",
              type: "local",
            },
            { from: "react", to: "sdk", label: "Prompt", type: "request" },
            { from: "sdk", to: "gemini", label: "Generate", type: "request" },
            {
              from: "gemini",
              to: "parser",
              label: "Text / JSON",
              type: "response",
            },
            { from: "parser", to: "lesson", label: "Render", type: "local" },
          ],
        },
      ],
    },
  },
  {
    id: 8,
    title: "HyperMatch",
    category: "HYPERWORK",
    description:
      "A hyperwork experience that connects guided product discovery with a focused workspace for comparing and organizing decisions.",
    tags: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS 4",
      "GSAP",
      "Motion",
    ],
    demo: "https://github.com/khanhnkq/HyperMatch",
    color: "bg-brand-yellow",
    // Temporary artwork until dedicated HyperMatch book images are added.
    image: "/front_paper.svg",
    page_cover: "/front_paper.svg",
    back_page_cover: "/back_paper.svg",
    architecture: {
      evidence: "conceptual-target",
      title: "Product matching architecture",
      summary:
        "A production-ready target architecture that evolves the current frontend demo into an AI-assisted product recommendation service.",
      sourceLabel: "Concept architecture",
      sourceUrl: "https://github.com/khanhnkq/HyperMatch",
      scenarios: [
        {
          id: "match-setup",
          label: "Match a setup",
          description:
            "Answers and an optional photo become structured signals, then AI and budget rules rank products from a commerce catalog.",
          nodes: [
            {
              id: "onboarding",
              label: "React onboarding",
              detail: "Needs, budget, photo",
              kind: "client",
            },
            {
              id: "api",
              label: "Match API",
              detail: "Validates request",
              kind: "service",
            },
            {
              id: "signals",
              label: "Signal pipeline",
              detail: "Profile + image features",
              kind: "runtime",
            },
            {
              id: "engine",
              label: "Match engine",
              detail: "AI + budget rules",
              kind: "service",
            },
            {
              id: "catalog",
              label: "Commerce catalog",
              detail: "Shopify / HyperWork",
              kind: "external",
            },
            {
              id: "results",
              label: "Ranked setup",
              detail: "Products + purchase links",
              kind: "output",
            },
          ],
          steps: [
            { from: "onboarding", to: "api", label: "Profile", type: "request" },
            { from: "api", to: "signals", label: "Normalize", type: "local" },
            {
              from: "signals",
              to: "engine",
              label: "Feature set",
              type: "request",
            },
            {
              from: "engine",
              to: "catalog",
              label: "Query products",
              type: "request",
            },
            {
              from: "catalog",
              to: "results",
              label: "Ranked matches",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 9,
    title: "Flotie",
    category: "E-COMMERCE",
    description:
      "A fashion e-commerce experience designed to turn visual storytelling into product discovery and purchase intent.",
    tags: ["React 19", "TypeScript", "Vite 7", "Tailwind CSS 4", "Radix UI"],
    demo: "https://github.com/khanhnkq/Flotie-landing",
    color: "bg-brand-white",
    // Temporary artwork until dedicated Flotie book images are added.
    image: "/front_paper.svg",
    page_cover: "/front_paper.svg",
    back_page_cover: "/back_paper.svg",
    architecture: {
      evidence: "conceptual-target",
      title: "Commerce request architecture",
      summary:
        "A target backend architecture for taking the existing editorial storefront from discovery through payment and inventory confirmation.",
      sourceLabel: "Concept architecture",
      sourceUrl: "https://github.com/khanhnkq/Flotie-landing",
      scenarios: [
        {
          id: "commerce-checkout",
          label: "Checkout",
          description:
            "The storefront reads catalog data, maintains a cart session, then coordinates order, payment, and inventory services.",
          nodes: [
            {
              id: "storefront",
              label: "React storefront",
              detail: "Browse + cart",
              kind: "client",
            },
            {
              id: "commerce",
              label: "Commerce API",
              detail: "Catalog + checkout",
              kind: "service",
            },
            {
              id: "cart",
              label: "Cart session",
              detail: "Items + totals",
              kind: "data",
            },
            {
              id: "order",
              label: "Order service",
              detail: "Creates order",
              kind: "service",
            },
            {
              id: "payment",
              label: "Payment gateway",
              detail: "Authorizes charge",
              kind: "external",
            },
            {
              id: "inventory",
              label: "Inventory",
              detail: "Reserve + confirm",
              kind: "data",
            },
            {
              id: "confirmation",
              label: "Confirmation",
              detail: "Receipt + status",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "storefront",
              to: "commerce",
              label: "Checkout",
              type: "request",
            },
            {
              from: "commerce",
              to: "cart",
              label: "Validate cart",
              type: "request",
            },
            { from: "cart", to: "order", label: "Create order", type: "local" },
            {
              from: "order",
              to: "payment",
              label: "Authorize",
              type: "request",
            },
            {
              from: "payment",
              to: "inventory",
              label: "Paid + reserve",
              type: "response",
            },
            {
              from: "inventory",
              to: "confirmation",
              label: "Confirmed",
              type: "event",
            },
          ],
        },
      ],
    },
  },
  {
    id: 10,
    title: "DocCleaner",
    category: "CHROME EXTENSION",
    subtitle: "KapKap Studio · Chrome Web Store",
    description:
      "Distraction-free reader for Studocu & Scribd that strips overlays, preloads document pages, and exports crisp, print-ready A4 PDFs in one click.",
    highlights: ["v1.9.0", "5.0 ★ Rating", "731+ Users", "Chrome Web Store"],
    tags: [
      "JavaScript",
      "Chrome Extension",
      "Manifest V3",
      "DOM Manipulation",
      "Print CSS",
      "i18n",
    ],
    demo: "https://chromewebstore.google.com/detail/doccleaner-better-studocu/fnhdoegoihnkgggnaiemommemdejhbkb",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/doccleaner-better-studocu/fnhdoegoihnkgggnaiemommemdejhbkb",
        kind: "store",
      },
      {
        label: "GitHub",
        url: "https://github.com/khanhnkq/DocCleaner",
        kind: "github",
      },
    ],
    color: "bg-brand-yellow",
    image: "/doccleaner-preview-unified.png",
    page_cover: "/doccleaner-preview.png",
    back_page_cover: "/back_page_cover_6.png",
    video: "/videos/doccleaner-demo.mp4",
    videoPoster: "/videos/doccleaner-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Document cleanup pipeline",
      summary:
        "A Manifest V3 service worker coordinates page cleanup, print preparation, and the browser's native PDF save flow.",
      sourceLabel: "Verified from DocCleaner source",
      sourceUrl: "https://github.com/khanhnkq/DocCleaner",
      scenarios: [
        {
          id: "clean-export",
          label: "Clean + export",
          description:
            "Navigation matching activates the extension, content cleanup prepares the DOM, then the browser prints a clean A4 document.",
          nodes: [
            {
              id: "page",
              label: "Document page",
              detail: "Matching navigation",
              kind: "client",
            },
            {
              id: "worker",
              label: "Service worker",
              detail: "Tab + navigation events",
              kind: "runtime",
            },
            {
              id: "content",
              label: "Content script",
              detail: "Runs cleanup commands",
              kind: "service",
            },
            {
              id: "dom",
              label: "Clean DOM",
              detail: "Remove noise + preload",
              kind: "data",
            },
            {
              id: "print",
              label: "Print CSS",
              detail: "A4 layout rules",
              kind: "runtime",
            },
            {
              id: "pdf",
              label: "Browser PDF",
              detail: "window.print()",
              kind: "output",
            },
          ],
          steps: [
            { from: "page", to: "worker", label: "Navigation", type: "event" },
            {
              from: "worker",
              to: "content",
              label: "Cleanup message",
              type: "request",
            },
            {
              from: "content",
              to: "dom",
              label: "Transform",
              type: "local",
            },
            { from: "dom", to: "print", label: "Prepare", type: "local" },
            {
              from: "print",
              to: "pdf",
              label: "Save as PDF",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 11,
    title: "Pinoria",
    category: "CHROME EXTENSION",
    subtitle: "KapKap Studio · Chrome Web Store",
    description:
      "Private, local-first Pinterest downloader for saving original-quality images, animated GIFs, and 1080p MP4 videos with audio—featuring 1-click hover actions, 6 color-coded folder shortcuts, and bulk board scanning.",
    highlights: ["v0.3.3", "18+ Users", "100% Local", "Chrome Web Store"],
    tags: [
      "TypeScript",
      "Chrome Extension",
      "Manifest V3",
      "Vite",
      "Vitest",
      "MediaBunny",
      "Offscreen Mux",
    ],
    demo: "https://chromewebstore.google.com/detail/pinoria-better-pinterest/kgnimebhaenopljiiifghikinalcepoh",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/pinoria-better-pinterest/kgnimebhaenopljiiifghikinalcepoh",
        kind: "store",
      },
      {
        label: "GitHub",
        url: "https://github.com/khanhnkq/Pinoria",
        kind: "github",
      },
    ],
    color: "bg-brand-blue",
    image: "/pinoria-preview.jpg",
    page_cover: "/pinoria-preview.jpg",
    back_page_cover: "/back_page_cover_3.png",
    video: "/videos/pinoria-demo.mp4",
    videoPoster: "/videos/pinoria-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Media download pipeline",
      summary:
        "The extension resolves Pinterest media in a service worker, downloads direct assets immediately, and sends HLS jobs through an offscreen muxing pipeline.",
      sourceLabel: "Verified from Pinoria source",
      sourceUrl: "https://github.com/khanhnkq/Pinoria",
      scenarios: [
        {
          id: "hls-download",
          label: "HLS download",
          description:
            "A split HLS stream is muxed locally in an offscreen document before Chrome saves the final file.",
          nodes: [
            {
              id: "pinterest",
              label: "Pinterest page",
              detail: "Pin / board scan",
              kind: "client",
            },
            {
              id: "content",
              label: "Content script",
              detail: "Sends media request",
              kind: "service",
            },
            {
              id: "worker",
              label: "Service worker",
              detail: "Validates + resolves",
              kind: "runtime",
            },
            {
              id: "offscreen",
              label: "Offscreen document",
              detail: "Local media job",
              kind: "runtime",
            },
            {
              id: "mux",
              label: "MediaBunny",
              detail: "Mux queue + object URL",
              kind: "service",
            },
            {
              id: "downloads",
              label: "Chrome downloads",
              detail: "Saves local file",
              kind: "output",
            },
          ],
          steps: [
            { from: "pinterest", to: "content", label: "Scan", type: "local" },
            {
              from: "content",
              to: "worker",
              label: "Runtime message",
              type: "request",
            },
            { from: "worker", to: "offscreen", label: "HLS job", type: "event" },
            {
              from: "offscreen",
              to: "mux",
              label: "Audio + video",
              type: "request",
            },
            {
              from: "mux",
              to: "downloads",
              label: "Object URL",
              type: "response",
            },
          ],
        },
        {
          id: "direct-download",
          label: "Direct asset",
          description:
            "Images and already-combined media skip muxing and go directly through the Chrome Downloads API.",
          nodes: [
            {
              id: "page",
              label: "Pinterest page",
              detail: "Original asset",
              kind: "client",
            },
            {
              id: "content",
              label: "Content script",
              detail: "Extracts candidate",
              kind: "service",
            },
            {
              id: "worker",
              label: "Service worker",
              detail: "Validates sender + URL",
              kind: "runtime",
            },
            {
              id: "resolve",
              label: "Media resolver",
              detail: "Selects best quality",
              kind: "service",
            },
            {
              id: "downloads",
              label: "Chrome downloads",
              detail: "Direct save",
              kind: "output",
            },
          ],
          steps: [
            { from: "page", to: "content", label: "Scan", type: "local" },
            { from: "content", to: "worker", label: "Resolve", type: "request" },
            { from: "worker", to: "resolve", label: "Validate", type: "local" },
            {
              from: "resolve",
              to: "downloads",
              label: "Download URL",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 12,
    title: "DanmaChat",
    category: "CHROME EXTENSION",
    subtitle: "KapKap Studio · Chrome & Firefox Extension",
    description:
      "Watch YouTube™ live streams in fullscreen without losing the live chat. Renders a draggable, resizable transparent chat overlay and 60FPS hardware-accelerated WAAPI Danmaku bullet comments across Chrome and Firefox.",
    highlights: ["v1.3.0", "60FPS WAAPI", "Chrome & Firefox", "6 Locales"],
    tags: [
      "JavaScript",
      "Manifest V3",
      "Web Animations API",
      "Chrome & Firefox",
      "Cross-Frame IPC",
      "60FPS Danmaku",
    ],
    demo: "https://chromewebstore.google.com/detail/danmachat-%E2%80%93-fullscreen-li/eapcgaoflonkgkhaeidekcnkaoniajad",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/danmachat-%E2%80%93-fullscreen-li/eapcgaoflonkgkhaeidekcnkaoniajad",
        kind: "store",
      },
      {
        label: "GitHub",
        url: "https://github.com/khanhnkq/youtube-chat-enhance",
        kind: "github",
      },
    ],
    color: "bg-brand-yellow",
    image: "/danmachat-preview.jpg",
    page_cover: "/danmachat-preview.jpg",
    back_page_cover: "/back_page_cover_5.png",
    video: "/videos/danmachat-demo.mp4",
    videoPoster: "/videos/danmachat-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "60FPS overlay & danmaku engine",
      summary:
        "The live chat iframe batches incoming messages at 80ms intervals over cross-frame IPC into a compositor-only WAAPI Danmaku and floating overlay renderer.",
      sourceLabel: "Verified from DanmaChat source",
      sourceUrl: "https://github.com/khanhnkq/youtube-chat-enhance",
      scenarios: [
        {
          id: "danmaku-pipeline",
          label: "60FPS Danmaku flow",
          description:
            "Incoming live chat messages are batched in 80ms buffers, collision-checked across video tracks, and animated via Web Animations API transforms.",
          nodes: [
            {
              id: "iframe",
              label: "Live chat iframe",
              detail: "YouTube live_chat DOM",
              kind: "client",
            },
            {
              id: "batcher",
              label: "chat-iframe.js",
              detail: "80ms IPC message batch",
              kind: "service",
            },
            {
              id: "injector",
              label: "chat-injector.js",
              detail: "Watch / live coordinator",
              kind: "runtime",
            },
            {
              id: "engine",
              label: "danmaku-engine.js",
              detail: "WAAPI + track collision",
              kind: "service",
            },
            {
              id: "overlay",
              label: "Video overlay",
              detail: "Compositor-only 60FPS",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "iframe",
              to: "batcher",
              label: "Observe DOM",
              type: "local",
            },
            {
              from: "batcher",
              to: "injector",
              label: "80ms postMessage",
              type: "event",
            },
            {
              from: "injector",
              to: "engine",
              label: "Queue items",
              type: "request",
            },
            {
              from: "engine",
              to: "overlay",
              label: "Transform tracks",
              type: "response",
            },
          ],
        },
        {
          id: "settings-sync",
          label: "Live styling sync",
          description:
            "Popup slider edits coalesce at 120ms and propagate through chrome.storage.onChanged to update colors, opacity, and box geometry without page reloads.",
          nodes: [
            {
              id: "popup",
              label: "Settings popup",
              detail: "Color, opacity, speed",
              kind: "client",
            },
            {
              id: "writer",
              label: "config-writer.js",
              detail: "120ms coalesced write",
              kind: "service",
            },
            {
              id: "storage",
              label: "chrome.storage",
              detail: "Local profile state",
              kind: "data",
            },
            {
              id: "box",
              label: "draggable-box.js",
              detail: "Drag, resize, minimize",
              kind: "runtime",
            },
            {
              id: "css",
              label: "overlay.css",
              detail: "Frameless fullscreen",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "popup",
              to: "writer",
              label: "Slider input",
              type: "local",
            },
            {
              from: "writer",
              to: "storage",
              label: "Commit prefs",
              type: "request",
            },
            {
              from: "storage",
              to: "box",
              label: "onChanged event",
              type: "event",
            },
            {
              from: "box",
              to: "css",
              label: "Apply layout",
              type: "response",
            },
          ],
        },
      ],
    },
  },
  {
    id: 13,
    title: "QR Studio",
    category: "CHROME EXTENSION",
    subtitle: "KapKap Studio · Chrome Web Store",
    description:
      "100% offline QR code generator, logo customizer, and multi-source scanner. Build styled QR codes (URL, Wi-Fi, vCard, VietQR, CSV batch ZIP) with automatic contrast guardrails, or decode from screen region snip (Alt+Shift+Q), pages, files, and clipboard.",
    highlights: ["v1.0.0", "100% Offline", "VietQR & Batch ZIP", "9 Locales"],
    tags: [
      "TypeScript",
      "Preact",
      "Manifest V3",
      "Tailwind CSS 4",
      "qr-code-styling",
      "jsQR",
      "JSZip",
      "Vitest",
    ],
    demo: "https://chromewebstore.google.com/detail/qr-studio-qr-code-generat/abfmlcamfcaemdgmghppoffjoelonpea",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/qr-studio-qr-code-generat/abfmlcamfcaemdgmghppoffjoelonpea",
        kind: "store",
      },
      {
        label: "GitHub",
        url: "https://github.com/khanhnkq/qr-extension",
        kind: "github",
      },
    ],
    color: "bg-brand-blue",
    image: "/qrstudio-preview.png",
    page_cover: "/qrstudio-preview.png",
    back_page_cover: "/back_page_cover_6.png",
    video: "/videos/qrstudio-demo.mp4",
    videoPoster: "/videos/qrstudio-poster.jpg",
    architecture: {
      evidence: "repo-confirmed",
      title: "Offline QR studio & snip decoder",
      summary:
        "All QR generation, logo embedding, contrast validation, CSV-to-ZIP batching, and Shadow DOM screen region decoding run strictly locally with zero network calls.",
      sourceLabel: "Verified from QR Studio source",
      sourceUrl: "https://github.com/khanhnkq/qr-extension",
      scenarios: [
        {
          id: "create-customize",
          label: "Create & batch export",
          description:
            "Templates format structured payloads, contrast checks enforce scannability, and qr-code-styling renders PNG, vector SVG, or batch ZIP archives.",
          nodes: [
            {
              id: "ui",
              label: "Popup / Studio",
              detail: "Preact + Tailwind 4",
              kind: "client",
            },
            {
              id: "templates",
              label: "templates.ts",
              detail: "URL, Wi-Fi, vCard, VietQR",
              kind: "service",
            },
            {
              id: "contrast",
              label: "contrast.ts",
              detail: "WCAG + ECC guardrail",
              kind: "runtime",
            },
            {
              id: "encoder",
              label: "qr-encoder.ts",
              detail: "qr-code-styling + logo",
              kind: "service",
            },
            {
              id: "export",
              label: "PNG / SVG / ZIP",
              detail: "Clipboard or JSZip",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "ui",
              to: "templates",
              label: "Build payload",
              type: "local",
            },
            {
              from: "templates",
              to: "contrast",
              label: "Validate palette",
              type: "request",
            },
            {
              from: "contrast",
              to: "encoder",
              label: "Render QR",
              type: "local",
            },
            {
              from: "encoder",
              to: "export",
              label: "Save / batch ZIP",
              type: "response",
            },
          ],
        },
        {
          id: "region-snip",
          label: "Screen region scan",
          description:
            "Alt+Shift+Q injects a Shadow DOM region snip overlay, crops the captured tab bitmap in an offscreen document, and decodes locally with jsQR.",
          nodes: [
            {
              id: "trigger",
              label: "Alt+Shift+Q / Menu",
              detail: "User scan trigger",
              kind: "client",
            },
            {
              id: "worker",
              label: "service-worker.ts",
              detail: "Tab capture + routing",
              kind: "runtime",
            },
            {
              id: "snip",
              label: "SnipApp.tsx",
              detail: "Shadow DOM crop box",
              kind: "client",
            },
            {
              id: "offscreen",
              label: "offscreen.ts + jsQR",
              detail: "Hybrid local decoder",
              kind: "service",
            },
            {
              id: "result",
              label: "url-safety + History",
              detail: "Safe link + storage",
              kind: "output",
            },
          ],
          steps: [
            {
              from: "trigger",
              to: "worker",
              label: "Start snip",
              type: "request",
            },
            {
              from: "worker",
              to: "snip",
              label: "Inject overlay",
              type: "event",
            },
            {
              from: "snip",
              to: "offscreen",
              label: "Cropped bitmap",
              type: "request",
            },
            {
              from: "offscreen",
              to: "result",
              label: "Decoded payload",
              type: "response",
            },
          ],
        },
      ],
    },
  },
];
