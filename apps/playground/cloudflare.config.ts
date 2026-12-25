import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "mercuryui",
    compatibilityDate: "2026-12-25",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;
