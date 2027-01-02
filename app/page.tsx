import Link from "next/link";
import { ThemeSwitch } from "fumadocs-ui/layouts/shared/slots/theme-switch";

const features = [
  { title: "Modular architecture", body: "Group controllers and providers by feature. Imports and exports define which dependencies cross module boundaries.", href: "/docs/fundamentals/modules", label: "Modules" },
  { title: "Dependency injection", body: "Register providers with explicit scopes and let PyNest resolve constructor dependencies across your module graph.", href: "/docs/fundamentals/dependency-injection", label: "Providers and scopes" },
  { title: "HTTP request pipeline", body: "Compose guards, pipes, interceptors, middleware, and exception filters around decorated controller routes.", href: "/docs/http/request-lifecycle", label: "Request lifecycle" },
  { title: "Database integrations", body: "Use optional SQLAlchemy, PostgreSQL, MongoDB, and Beanie modules, or keep Django in charge of its own ORM.", href: "/docs/database/overview", label: "Database guides" },
  { title: "Real-time and jobs", body: "Build WebSocket gateways and rooms, publish in-process events, and schedule recurring work.", href: "/docs/realtime/overview", label: "Real-time guides" },
  { title: "FastAPI and Django", body: "Create a FastAPI application with PyNest, or mount PyNest HTTP controllers inside an existing Django project.", href: "/docs/integrations", label: "Integrations" },
];

const modules = [
  { name: "AppModule", role: "imports feature modules" },
  { name: "UsersModule", role: "registers UsersController and UsersService" },
  { name: "UsersController", role: "maps HTTP routes to application work" },
  { name: "UsersService", role: "owns feature logic and injected dependencies" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-fd-background text-fd-foreground">
      <header className="border-b border-fd-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="PyNest home">
            <span className="grid size-8 place-items-center rounded-md bg-emerald-700 text-sm font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">P</span>
            <span>PyNest</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm sm:gap-6" aria-label="Main navigation">
            <Link href="/docs" className="text-fd-muted-foreground transition-colors hover:text-fd-foreground">Docs</Link>
            <Link href="/docs/getting-started/quick-start" className="hidden text-fd-muted-foreground transition-colors hover:text-fd-foreground sm:block">Quick start</Link>
            <a href="https://github.com/Rajugupta1234185/PyNest" target="_blank" rel="noreferrer" className="hidden text-fd-muted-foreground transition-colors hover:text-fd-foreground sm:block">GitHub ↗</a>
            <ThemeSwitch mode="light-dark-system" aria-label="Change color theme" />
          </nav>
        </div>
      </header>

      <section className="border-b border-fd-border">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <p className="mb-5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">A modular Python backend framework</p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-5xl lg:text-6xl">Structure for Python backends that grow.</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-fd-muted-foreground sm:text-lg">
              PyNest brings modules, dependency injection, and a clear request pipeline to FastAPI applications. Keep FastAPI’s ASGI foundation while organizing code around features.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs/getting-started/quick-start" className="rounded-md bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400">Get started <span aria-hidden="true">→</span></Link>
              <a href="https://github.com/Rajugupta1234185/PyNest" target="_blank" rel="noreferrer" className="rounded-md border border-fd-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-fd-muted">View on GitHub ↗</a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs text-fd-muted-foreground"><span>Python 3.11+</span><span>Built on FastAPI</span><span>Optional Django bridge</span></div>
          </div>
          <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card shadow-sm">
            <div className="flex items-center justify-between border-b border-fd-border px-4 py-3"><span className="text-xs font-medium text-fd-muted-foreground">Install PyNest</span><span className="font-mono text-[11px] text-fd-muted-foreground">pip</span></div>
            <pre className="overflow-x-auto px-5 py-5 text-sm leading-7"><code><span className="text-fd-muted-foreground">$ </span>python -m pip install pynest-framework</code></pre>
            <div className="border-t border-fd-border px-4 py-3 text-xs text-fd-muted-foreground">Then scaffold a modular app and run it locally.</div>
            <pre className="overflow-x-auto border-t border-fd-border px-5 py-4 text-xs leading-6"><code>pynest new my-api{"\n"}cd my-api{"\n"}pip install -e &quot;.[dev]&quot;{"\n"}uvicorn my_api.main:app --reload --app-dir src</code></pre>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-emerald-700 dark:text-emerald-400">How the architecture fits</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">A small set of pieces with clear jobs.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-fd-muted-foreground">The root module assembles features. Each feature module registers its controllers and providers. The application factory discovers routes and connects the request pipeline.</p>
            <Link href="/docs/fundamentals/overview" className="mt-5 inline-flex text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Explore core concepts →</Link>
          </div>
          <div className="overflow-hidden rounded-lg border border-fd-border">
            <div className="grid grid-cols-[minmax(125px,.7fr)_1.3fr] border-b border-fd-border bg-fd-muted/50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[.12em] text-fd-muted-foreground"><span>Component</span><span>Responsibility</span></div>
            {modules.map((item, index) => <div key={item.name} className={index < modules.length - 1 ? "grid grid-cols-[minmax(125px,.7fr)_1.3fr] gap-3 border-b border-fd-border px-4 py-3.5 text-sm" : "grid grid-cols-[minmax(125px,.7fr)_1.3fr] gap-3 px-4 py-3.5 text-sm"}><code className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">{item.name}</code><span className="text-fd-muted-foreground">{item.role}</span></div>)}
            <div className="border-t border-fd-border bg-fd-muted/30 px-4 py-3 text-xs text-fd-muted-foreground">Request → middleware → guards → parameter resolution and pipes → interceptors → controller</div>
          </div>
        </div>
      </section>

      <section className="border-y border-fd-border bg-fd-muted/20">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.14em] text-emerald-700 dark:text-emerald-400">Explore PyNest</p><h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Build on the features your application needs.</h2></div>
          <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => <article key={feature.title} className="border-t border-fd-border py-5">
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-fd-muted-foreground">{feature.body}</p>
              <Link href={feature.href} className="mt-3 inline-flex text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">{feature.label} →</Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-emerald-700 dark:text-emerald-400">Familiar Python, organized by feature</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Keep HTTP details out of application services.</h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-fd-muted-foreground">A controller receives a request and delegates work to an injected provider. PyNest discovers the controller through a module and exposes its route through the FastAPI app.</p>
            <Link href="/docs/getting-started/first-feature" className="mt-5 inline-flex text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Build a complete feature →</Link>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-fd-border bg-fd-card p-5 text-xs leading-6 sm:text-sm"><code>{"from pynest import Controller, Get, Injectable, Module\n\n@Injectable()\nclass UsersService:\n    def list(self):\n        return [{\"id\": 1, \"name\": \"Ada\"}]\n\n@Controller(\"/users\")\nclass UsersController:\n    def __init__(self, users: UsersService):\n        self.users = users\n\n    @Get(\"/\")\n    def list_users(self):\n        return self.users.list()\n\n@Module(controllers=(UsersController,), providers=(UsersService,))\nclass UsersModule:\n    pass"}</code></pre>
        </div>
      </section>

      <footer className="border-t border-fd-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>PyNest is open-source software licensed under MIT.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            <Link href="/docs">Documentation</Link><Link href="/docs/getting-started/installation">Installation</Link>
            <Link href="/docs/additional-resources/contributing">Contributing</Link>
            <a href="https://github.com/Rajugupta1234185/PyNest" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://github.com/Rajugupta1234185/PyNest/blob/main/pynest-framework/LICENSE" target="_blank" rel="noreferrer">MIT license</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
