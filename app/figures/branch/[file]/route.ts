import { BRANCH_FIGURE_KINDS, isBranchFigureKind } from "@/components/sections/branch-figures/points";
import { stillFigureSvg } from "@/components/sections/branch-figures/still";

// The still picture of a branch's dot figure, as a file: /figures/branch/<kind>.svg.
// Branch cards use it as a CSS mask (branch-figure.module.css). Written into
// the page instead, six of them were a third of the home page's HTML.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCH_FIGURE_KINDS.map((kind) => ({ file: `${kind}.svg` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const kind = (await params).file.replace(/\.svg$/, "");
  if (!isBranchFigureKind(kind)) return new Response("Not found", { status: 404 });
  return new Response(stillFigureSvg(kind), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
