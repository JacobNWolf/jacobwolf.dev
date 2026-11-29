import type { InferEnv } from "@alchemy.run/cloudflare";
import { Website as CloudflareWebsite, providers, state } from "@alchemy.run/cloudflare";
import { Stack, Stage } from "alchemy";
import { gen } from "effect/Effect";

const websiteConfiguration = (stage: string) => {
  if (stage !== "prod") {
    return { domain: undefined };
  }

  return {
    domain: {
      name: "www.jacobwolf.dev",
      redirects: ["jacobwolf.dev"],
    },
  };
};

export const Website = CloudflareWebsite.Astro(
  "Website",
  gen(function* () {
    const stage = yield* Stage;

    return websiteConfiguration(stage);
  }),
);
export type WebsiteEnv = InferEnv<typeof Website>;

export default Stack(
  "jacobwolf-dev",
  {
    providers: providers(),
    state: state(),
  },
  gen(function* () {
    const site = yield* Website;

    return {
      url: site.url,
    };
  }),
);
