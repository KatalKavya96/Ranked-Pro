export function normalizePhone(raw: string) {
    // VERY simple normalizer; adapt to your region
    return raw.replace(/\D/g, ""); // keep digits only
  }
  