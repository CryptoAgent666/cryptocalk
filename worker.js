import { onRequestPost } from "./functions/api/contact.js";
import { handleAstroFile } from "./functions/astro-files.js";
import { handleFx } from "./functions/api/fx.js";
import { handleGas } from "./functions/api/gas.js";
import { handleWhattomine } from "./functions/api/whattomine.js";

function isContactEndpoint(pathname) {
  return pathname === "/api/contact";
}

// ES/PT/TR/HI were retired on 2026-12-11 (CONSOLIDATION-PLAN.md, phase 2). Every other retired
// locale URL is redirected by public/.htaccess, but /<lang>/contact* is routed to this Worker
// (wrangler.toml) and never reaches Apache, so the redirect has to live here as well.
const RETIRED_LOCALE_CONTACT = /^\/(es|pt|tr|hi)\/contact(\/|$)/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (RETIRED_LOCALE_CONTACT.test(url.pathname)) {
      return Response.redirect(`${url.origin}/contact/${url.search}`, 301);
    }

    if (isContactEndpoint(url.pathname)) {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      return onRequestPost({
        request,
        env,
        waitUntil: (promise) => ctx.waitUntil(promise),
      });
    }

    if (url.pathname === "/api/whattomine") {
      return handleWhattomine(request, ctx);
    }

    if (url.pathname === "/api/fx") {
      return handleFx(request, ctx);
    }

    if (url.pathname === "/api/gas") {
      return handleGas(request, ctx);
    }

    // The files of the current build never get here: Cloudflare serves them before it runs this code.
    if (url.pathname.startsWith("/_astro/")) {
      return handleAstroFile(request, ctx);
    }

    return env.ASSETS.fetch(request);
  },
};
