import type { Config } from "@react-router/dev/config";

export default {
  basename: process.env.BASE_PATH ?? "/",
  ssr: false,
  prerender: ["it", "en", "uk"].flatMap((l) => [`/${l}`, `/${l}/tour`, `/${l}/about`, `/${l}/privacy`]),
} satisfies Config;
