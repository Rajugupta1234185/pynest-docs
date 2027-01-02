
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/components/mdx";

import {
    DocsBody,
    DocsPage,
} from "fumadocs-ui/layouts/docs/page";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug?: string[] }>;
}) {
    const { slug = [] } = await params;
    const page = source.getPage(slug);

    if (!page) {
        return {};
    }

    return {
        title: page.data.title,
        description: page.data.description,
    };
}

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
            <header className="relative mb-8 border-b border-fd-border pb-7 pt-2">
                <h1 className="text-3xl font-semibold tracking-tight text-fd-foreground sm:text-4xl">
                    {page.data.title}
                </h1>

                {page.data.description && (
                    <p className="mt-3 max-w-2xl text-base leading-7 text-fd-muted-foreground">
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
