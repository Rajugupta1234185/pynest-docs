import type { ReactNode } from "react";
import Link from "next/link";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";

export default function Layout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <DocsLayout
            tree={source.getPageTree()}
            nav={{
                title: (
                    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
                        <span className="grid size-7 place-items-center rounded-md bg-emerald-700 text-xs font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">P</span>
                        <span>PyNest</span>
                    </Link>
                ),
            }}
            githubUrl="https://github.com/Rajugupta1234185/PyNest"
            searchToggle={{ enabled: true }}
            themeSwitch={{ enabled: true, mode: "light-dark-system" }}
        >
            {children}
        </DocsLayout>
    );
}
