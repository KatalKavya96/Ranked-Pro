export function pretty(s: string) {
    return s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }
  