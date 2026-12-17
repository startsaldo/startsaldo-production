import { createFileRoute, redirect } from "@tanstack/react-router";

/** Former English address of the booking page; kept as a permanent redirect for existing links. */
export const Route = createFileRoute("/en/termin")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/en/appointment", statusCode: 301 });
  },
});
