import { buildRobots } from "@/lib/site";

// Next.js metadata route: generates /robots.txt at build time.
export default function robots() {
  return buildRobots();
}
