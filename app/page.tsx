
import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Dependency Injection",
    description:
      "Manage application dependencies with singleton, transient, and request-scoped providers.",
  },
  {
    number: "02",
    title: "Modular Architecture",
    description:
      "Build maintainable applications using modules, providers, controllers, and dynamic modules.",
  },
  {
    number: "03",
    title: "Powerful HTTP Lifecycle",
    description:
      "Organize request processing with guards, interceptors, pipes, filters, and middleware.",
  },
  {
    number: "04",
    title: "WebSocket Gateways",
    description:
      "Create real-time applications with gateway lifecycle hooks, message handlers, and rooms.",
  },
  {
    number: "05",
    title: "Background Processing",
    description:
      "Schedule recurring jobs and build event-driven applications with the scheduler and event emitter.",
  },
  {
    number: "06",
    title: "Production Integrations",
    description:
      "Connect configuration, logging, databases, caching, storage, rate limiting, and health checks.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Py<span className="text-violet-400">Nest</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <Link href="/docs" className="transition hover:text-white">
              Documentation
            </Link>
            <a
              href="https://github.com/Rajugupta1234185/PyNest"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2 lg:py-36">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              Structured Python backend development
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Build better
              <span className="block text-violet-400">
                Python backends.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-400">
              A modular Python backend framework inspired by NestJS and
              powered by FastAPI. Bring structure, scalability, and
              developer-friendly architecture to your applications.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/docs"
                className="rounded-lg bg-violet-500 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-400"
              >
                Explore Documentation →
              </Link>

              <a
                href="https://github.com/Rajugupta1234185/PyNest"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                View on GitHub ↗
              </a>
            </div>

            <p className="mt-8 text-sm text-zinc-500">
              Modular architecture · Dependency injection · FastAPI
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-violet-950/30">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-zinc-500">
                main.py
              </span>
            </div>

            <div className="overflow-x-auto p-6 text-sm leading-8">
              <pre className="font-mono text-zinc-300">
                <code>
                  <span className="text-violet-400">from</span> pynest{" "}
                  <span className="text-violet-400">import</span>{" "}
                  Injectable{"\n\n"}
                  <span className="text-zinc-500">
                    # Define application services
                  </span>
                  {"\n"}
                  <span className="text-violet-400">@Injectable</span>(){"\n"}
                  <span className="text-violet-400">class</span>{" "}
                  <span className="text-yellow-300">UsersService</span>:{"\n"}
                  {"    "}
                  <span className="text-violet-400">def</span>{" "}
                  <span className="text-blue-300">find_all</span>(self):{"\n"}
                  {"        "}
                  <span className="text-violet-400">return</span> [
                  <span className="text-green-300">&quot;user-1&quot;</span>,{" "}
                  <span className="text-green-300">&quot;user-2&quot;</span>
                  ]{"\n\n"}
                  <span className="text-zinc-500">
                    # Organize your backend into modules
                  </span>
                  {"\n"}
                  <span className="text-violet-400">class</span>{" "}
                  <span className="text-yellow-300">UsersModule</span>:{"\n"}
                  {"    "}providers = [UsersService]
                </code>
              </pre>
            </div>

            <div className="border-t border-white/10 px-6 py-4 text-xs text-zinc-500">
              Structured code. Maintainable applications.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Framework capabilities
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to build structured backends.
          </h2>

          <p className="mt-5 leading-7 text-zinc-400">
            PyNest provides the architectural building blocks needed to
            organize and scale Python backend applications.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-7 transition hover:border-violet-400/40 hover:bg-white/[0.04]"
            >
              <span className="font-mono text-sm text-violet-400">
                / {feature.number}
              </span>

              <h3 className="mt-6 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold">
              Ready to build with PyNest?
            </h2>

            <p className="mt-4 text-zinc-400">
              Start with the documentation and explore the framework.
            </p>
          </div>

          <Link
            href="/docs"
            className="shrink-0 rounded-lg bg-violet-500 px-7 py-4 font-semibold transition hover:bg-violet-400"
          >
            Get Started →
          </Link>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>© 2026 PyNest. Open-source Python backend framework.</p>

        <a
          href="https://github.com/Rajugupta1234185/PyNest"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-white"
        >
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}
