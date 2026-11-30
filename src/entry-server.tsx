// oxlint-disable react/only-export-components
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";

import { routes } from "./routes";

export { prerenderPaths, routeMeta, SITE_URL, SITE_NAME } from "./lib/seo";

const handler = createStaticHandler(routes);

/** Render one URL to app markup for the prerender step. */
export async function render(url: string) {
  const request = new Request(`http://localhost${url}`);
  const context = await handler.query(request);

  if (context instanceof Response) {
    throw new Error(`Unexpected redirect while prerendering ${url}: ${context.status}`);
  }

  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(<StaticRouterProvider router={router} context={context} />);
}
