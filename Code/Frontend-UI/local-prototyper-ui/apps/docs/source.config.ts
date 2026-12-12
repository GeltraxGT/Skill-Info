import {
  rehypeCodeDefaultOptions,
  remarkCodeTab,
  remarkSteps,
} from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";

export const docs = defineDocs({
  dir: "content/docs",
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
    },
    remarkPlugins: [remarkCodeTab, remarkSteps],
  },
});
