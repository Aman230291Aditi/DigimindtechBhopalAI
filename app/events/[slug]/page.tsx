"use client";

import { useParams, useRouter } from "next/navigation";
import { projects } from "../../data/projects";
import { ProjectDetails } from "../../newsandevent/ProjectShowcase";

export default function EventDetailsPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const projectId = Number(params.slug);
  const slug = params.slug as string;
  // Get project using URL slug
 const project = projects.find(
    (item) => String(item.id) === slug
  );
  // Event not found
  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F9FF]">
        <h1 className="text-3xl font-bold text-gray-900">Event Not Found</h1>

        <p className="text-gray-500 mt-3">
          The event you are looking for does not exist.
        </p>


        <button
          onClick={() => router.push("/events")}
          className="mt-5 px-5 py-3 bg-blue-600 text-white rounded"
        >
          Back to Events
        </button>
        <button
          onClick={() => router.push("/events")}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Back to Events
        </button>
      </div>
    );
  }

  return (
    <ProjectDetails
      project={project}
      onBack={() => router.push("/events")}
      interval={4000}
    />
  );
}
