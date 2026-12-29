import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="mx-auto grid gap-4 px-6 py-20 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
      <h1 className="col-span-full text-4xl font-bold text-[#0a1033]">
        Our services
      </h1>
      <Link
        href="/services/ai-software-development"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">AI Software Development</h2>
        <p className="mt-2 text-sm">
          Software with AI built in, designed around the way your team works.
        </p>
      </Link>
      <Link
        href="/services/llm-development"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">LLM Development</h2>
        <p className="mt-2 text-sm">
          Language model applications grounded in your own knowledge.
        </p>
      </Link>
      <Link
        href="/services/ai-consulting"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">AI Consulting</h2>
        <p className="mt-2 text-sm">
          A clear plan for where AI is worth using, and where it isn't.
        </p>
      </Link>
      <Link
        href="/services/video-analytics"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Video Analytics</h2>
        <p className="mt-2 text-sm">
          Turn camera footage into information you can act on.
        </p>
      </Link>
      <Link
        href="/services/technical-consulting"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Technical Consulting</h2>
        <p className="mt-2 text-sm">
          Experienced advice on architecture, technology choices and delivery.
        </p>
      </Link>
      <Link
        href="/services/data-engineering"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Data Engineering</h2>
        <p className="mt-2 text-sm">
          Reliable pipelines that get clean data where it's needed.
        </p>
      </Link>
      <Link
        href="/services/product-engineering"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Product Engineering</h2>
        <p className="mt-2 text-sm">
          From first idea to a product people can use.
        </p>
      </Link>
      <Link
        href="/services/cloud-management"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Cloud Management</h2>
        <p className="mt-2 text-sm">
          Keep your cloud environment secure, visible and cost aware.
        </p>
      </Link>
      <Link
        href="/services/custom-solutions"
        className="rounded-lg bg-[#eef2fd] p-6 hover:bg-[#2d56d7] hover:text-[#fff]"
      >
        <h2 className="text-lg font-bold">Custom Solutions</h2>
        <p className="mt-2 text-sm">
          Web applications and mobile apps made for your business.
        </p>
      </Link>
    </main>
  );
}
