
"use client";

import { useRouter } from "next/navigation";
import { ProjectDetails } from "../../newsandevent/ProjectShowcase";
import { projects } from "../../data/projects";

type Project = (typeof projects)[number];

interface EventDetailsClientProps {
  project: Project;
}

export default function EventDetailsClient({
  project,
}: EventDetailsClientProps) {
  const router = useRouter();

  return (
    <ProjectDetails
      project={project}
      onBack={() => router.push("/events")}
      interval={4000}
    />
  );
}
