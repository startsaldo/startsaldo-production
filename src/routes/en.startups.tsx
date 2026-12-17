import { createFileRoute, redirect } from "@tanstack/react-router";

/** Former English address of the formation page; kept as a permanent redirect for existing links. */
export const Route = createFileRoute("/en/startups")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/en/formation-startups", statusCode: 301 });
  },
});
