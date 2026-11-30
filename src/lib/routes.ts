export const ROUTES = {
  HOME: "#home",
  OPPORTUNITIES: "#opportunities",
  CANDIDATES: "#candidates",
  RECRUITERS: "#recruiters",
  HOW_IT_WORKS: "#how-it-works",
  FAQ: "#faq",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  PRIVACY: "#privacy",
  TERMS: "#terms",
  CONTACT: "#contact",
} as const;

export type RouteKey = keyof typeof ROUTES;
