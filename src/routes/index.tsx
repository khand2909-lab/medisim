import { createFileRoute } from "@tanstack/react-router";
import { MedsimApp } from "@/components/MedsimApp";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MedsimApp />;
}
