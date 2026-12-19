
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/components/mdx";

import {
    DocsBody,
    DocsPage,
} from "fumadocs-ui/layouts/docs/page";

export function generateStaticParams() {
    return source.generateParams();
}

function DocsLoading() {
    return (
        <div className="mx-auto w-full max-w-3xl animate-pulse space-y-5 py-12">
            <div className="h-3 w-24 rounded bg-muted" />
            <div className="h-10 w-2/3 rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-5/6 rounded bg-muted" />
        </div>
    );
}

async function DocsContent({
    params,
}: {
    params: Promise<{ slug?: string[] }>;
}) {
    const { slug = [] } = await params;
    const page = source.getPage(slug);

    if (!page) {
        notFound();
    }

    const { body: MDX, toc } = await page.data.load();

    return (
        <DocsPage toc={toc}>
            <header className="relative mb-10 border-b border-fd-border pb-8 pt-4">
                <div className="mb-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">
                        PyNest Documentation
                    </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl lg:text-5xl">
                    {page.data.title}
                </h1>

                {page.data.description && (
                    <p className="mt-4 max-w-2xl text-base leading-7 text-fd-muted-foreground sm:text-lg">
                        {page.data.description}
                    </p>
                )}
            </header>

            <DocsBody>
                <MDX components={getMDXComponents()} />
            </DocsBody>
        </DocsPage>
    );
}

export default function Page({
    params,
}: {
    params: Promise<{ slug?: string[] }>;
}) {
    return (
        <Suspense fallback={<DocsLoading />}>
            <DocsContent params={params} />
        </Suspense>
    );
}
