import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/root-redirect.tsx"), // "/" → "/it"
  route(":lang", "routes/lang-layout.tsx", [
    index("routes/home.tsx"), // /it, /en, /uk
    route("tour", "routes/tour.tsx"), // /it/tour, /en/tour, /uk/tour
    route("about", "routes/about.tsx"), // /it/about, /en/about, /uk/about
    route("privacy", "routes/privacy.tsx"), // /it/privacy, /en/privacy, /uk/privacy
  ]),
] satisfies RouteConfig;