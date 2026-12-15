import { problemRoute } from "@/components/problems/problem-page";

export const dynamic = "force-static";
export const dynamicParams = false;

const route = problemRoute("classical-mechanics");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
