import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { IOS_CATALOGUE, iosCatalogue } from "@/scripts/playgrounds/export-data";

// The iOS app is a repository of its own, so a fresh checkout of this one lacks it.
it.skipIf(!existsSync("ios/PhysicsPackages"))("the iOS copy of the playground catalogue is up to date", () => {
  expect(readFileSync(IOS_CATALOGUE, "utf8"), "run pnpm playgrounds:export").toBe(iosCatalogue());
});
