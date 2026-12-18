export const NAV_ITEMS = [
  { path: "/", label: "Home", title: "NEXORA — Digital Studio" },
  { path: "/about", label: "About", title: "About — NEXORA" },
  { path: "/services", label: "Services", title: "Services — NEXORA" },
  { path: "/work", label: "Our Work", title: "Our Work — NEXORA" },
];

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  const match = NAV_ITEMS.find((item) => item.path === trimmed);
  return match ? match.path : "/";
}
