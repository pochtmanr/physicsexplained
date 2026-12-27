/** Writes the playground catalogue for the iOS app: `pnpm playgrounds:export`. */
import { writeFileSync } from "node:fs";
import { IOS_CATALOGUE, iosCatalogue } from "./export-data";

writeFileSync(IOS_CATALOGUE, iosCatalogue());
console.log(`Wrote ${IOS_CATALOGUE}`);
