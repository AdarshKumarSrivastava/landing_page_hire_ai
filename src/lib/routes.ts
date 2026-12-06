export const ROUTES = {
  HOME: "/",
  OPPORTUNITIES: "#opportunities",
  CANDIDATES: "#candidates",
  RECRUITERS: "#recruiters",
  HOW_IT_WORKS: "#how-it-works",
  FAQ: "#faq",
  CONTACT: "#cta",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  PRIVACY: "/privacy",
  TERMS: "/terms",
} as const;

export type RouteKey = keyof typeof ROUTES;
