// source.config.ts
import {
  rehypeCodeDefaultOptions,
  remarkCodeTab,
  remarkSteps
} from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
var docs = defineDocs({
  dir: "content/docs"
});
var source_config_default = defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions
    },
    remarkPlugins: [remarkCodeTab, remarkSteps]
  }
});
export {
  source_config_default as default,
  docs
};
