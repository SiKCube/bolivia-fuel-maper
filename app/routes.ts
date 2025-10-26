import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  // STATIONS
  route("/biopetrol", "./routes/bioPetrol.tsx"),
  route("/genex", "./routes/genex.tsx"),
  // API
  route("/api/biopetrol", "./routes/api/getBioPetrol.ts"),
  route("/api/genex", "./routes/api/getGenex.ts"),
  // Other routes
  route("/goto", "./routes/goto.tsx")
] satisfies RouteConfig;
