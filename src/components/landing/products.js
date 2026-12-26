import {
  Award, BarChart2, Bell, BookOpen, Brain, Calendar, Camera, CloudSun, FileText, Flame, Github, Globe,
  Grid, ListOrdered, Plug, Shapes, Shield, TrendingUp, Undo2, Upload, Users, Utensils, Zap,
} from "lucide-react";

const APP_STORE = "https://apps.apple.com/us/app/pledgeproof/id6759847480";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.zynclo.pledgeproof";

export const PRODUCTS = [
  {
    id: "pledgeproof",
    name: "PledgeProof",
    accent: "orange",
    status: "v2.0",
    kind: "iOS & Android",
    icon: { webp: "/assets/apps/pledgeproof" },
    description: "AI-powered accountability app with a patent-pending lock-and-schedule system.",
    features: [
      { icon: Camera, label: "AI image verification" },
      { icon: Brain, label: "LLM-based judge" },
      { icon: Shield, label: "Pending locks" },
      { icon: Calendar, label: "Flexible scheduling" },
      { icon: Flame, label: "Streak tracking" },
      { icon: Utensils, label: "Food lock", soon: true },
    ],
    links: [
      { label: "App Store", href: APP_STORE, primary: true },
      { label: "Google Play", href: GOOGLE_PLAY, primary: true },
    ],
    legal: [
      { label: "Terms", to: "/pledgeproof/terms" },
      { label: "Privacy", to: "/pledgeproof/privacy" },
    ],
  },
  {
    id: "just-apply",
    name: "Just Apply",
    accent: "amber",
    status: "Beta",
    kind: "Desktop app",
    icon: { src: "/assets/apps/just-apply.svg" },
    description:
      "The semi-autonomous apply studio for macOS, Windows & Linux. Build your profile once, and Just Apply researches, writes, fills, and tracks every application at 20× the speed.",
    features: [
      { icon: FileText, label: "Tailored resume and cover letter in your own template" },
      { icon: Zap, label: "20× faster, with no copy-pasting or tab switching" },
      { icon: Globe, label: "Browser agent fills forms, then asks before it submits" },
      { icon: Bell, label: "Deep company research before every application" },
      { icon: BarChart2, label: "Smart job tracker with every artifact auto-logged" },
    ],
    links: [{ label: "Website", href: "https://just-apply.zynclo.com", primary: true }],
  },
  {
    id: "zoomify",
    name: "Zoomify",
    accent: "sky",
    status: "v1.0",
    kind: "MCP server",
    icon: { webp: "/assets/apps/zoomify", padded: true },
    description:
      "A zoom lens for AI agents. Connect the Zoomify MCP server and your agent can grid hard-to-read maps, diagrams & scans, then zoom in until every detail is sharp.",
    features: [
      { icon: Plug, label: "Works with Claude Code, Cursor, VS Code & more" },
      { icon: Grid, label: "Grid + zoom tools for tiny text and dense regions" },
      { icon: FileText, label: "Blueprints, site maps, scans, long screenshots & PDFs" },
      { icon: Undo2, label: "Undo, redo & restore, so the agent can backtrack" },
      { icon: BookOpen, label: "Built-in skills that teach your agent to zoom well" },
      { icon: Upload, label: "Open source, with one-time uploads for local files" },
    ],
    links: [
      { label: "Website", href: "https://zoomify.zynclo.com", primary: true },
      { label: "GitHub", href: "https://github.com/Zynclo-Softwares/Zoomify", icon: Github },
    ],
  },
  {
    id: "healthbot",
    name: "HealthBot",
    accent: "emerald",
    status: "v1.0",
    kind: "Web app",
    icon: { glyph: "dumbbell" },
    description:
      "Workout and nutrition tracker for trainers and clients. Log sessions and meals, follow your progress, and get AI coaching built on your own PRs and food logs.",
    features: [
      { icon: Users, label: "Real-time trainer and client collaboration" },
      { icon: TrendingUp, label: "Live fitness progress tracking" },
      { icon: Brain, label: "Coach AI chat with personalized health insights" },
      { icon: Award, label: "Suggestions based on recorded PRs & bests" },
      { icon: Calendar, label: "AI-assisted session planning" },
      { icon: Utensils, label: "Snap a meal photo for calories & macros" },
    ],
    links: [{ label: "Website", href: "https://healthbot.zynclo.com", primary: true }],
  },
  {
    id: "tomato",
    name: "Tomato Playroom",
    accent: "rose",
    status: "New",
    kind: "Web app for kids",
    icon: { glyph: "tomato" },
    description:
      "Cheerful, calm mini games designed for autistic children to play and learn, with a profile for every child and progress saved as they go.",
    features: [
      { icon: Shapes, label: "Count the Tomatoes & Sort It Out: counting and sorting" },
      { icon: ListOrdered, label: "My Day in Order: everyday routines in pictures" },
      { icon: Calendar, label: "Where Is Today? Find today on the calendar" },
      { icon: CloudSun, label: "What's the Weather? Stamp today's weather" },
      { icon: Users, label: "A profile per child, with progress saved for every game" },
    ],
    links: [{ label: "Website", href: "https://tomato.zynclo.com", primary: true }],
  },
];
