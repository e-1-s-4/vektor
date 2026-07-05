import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ACCESS_HREF, BLOG_PAGE } from "@/lib/constants";

export default function BlogPage() {
  return (
    <main className="layout-shell flex min-h-screen items-center py-32">
      <section className="surface-panel w-full px-8 py-16 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
          {BLOG_PAGE.eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-display text-text-primary">
          {BLOG_PAGE.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-[34rem] text-lg leading-8 text-text-secondary">
          {BLOG_PAGE.description}
        </p>
        <div className="mt-8">
          <Button asChild>
            <Link href={ACCESS_HREF}>{BLOG_PAGE.cta}</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
