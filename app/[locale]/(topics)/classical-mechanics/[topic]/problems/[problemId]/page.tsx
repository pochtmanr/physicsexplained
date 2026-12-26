import { problemRoute } from "@/components/problems/problem-page";

export const dynamic = "force-static";
// No `dynamicParams = false`: an unknown problem must reach the page so that
// its notFound() shows the 404 of the locale layout, in the reader's language.

const route = problemRoute("classical-mechanics");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
