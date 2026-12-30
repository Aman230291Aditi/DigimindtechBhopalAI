
import { projects } from "../../data/projects";
import EventDetailsClient from "./EventDetailsClient";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: String(project.id),
  }));
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => String(item.id) === slug
  );

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F9FF]">
        <h1 className="text-3xl font-bold text-gray-900">
          Event Not Found
        </h1>

        <p className="text-gray-500 mt-3">
          The event you are looking for does not exist.
        </p>

        <a
          href="/events"
          className="mt-5 px-5 py-3 bg-blue-600 text-white rounded"
        >
          Back to Events
        </a>
      </div>
    );
  }

  return <EventDetailsClient project={project} />;
}
