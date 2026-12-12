import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { TypeTable } from "fumadocs-ui/components/type-table";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import { Banner } from "fumadocs-ui/components/banner";
import { ComponentPreview } from "@/components/component-preview";
import { ComponentSource } from "@/components/component-source";
import { CollapsibleCode } from "@/components/collapsible-code";
import { CustomCodeBlock } from "@/components/custom-codeblock";
import { PackageManagers } from "@/components/package-managers";
import { RelatedComponents } from "@/components/related-components";
import { OpenInPlayground } from "@/components/open-in-playground";
import { ComposeUsage } from "@/components/compose-usage";

export function getMDXComponents(): MDXComponents {
  return {
    ...defaultMdxComponents,
    pre: CustomCodeBlock,
    ComponentPreview,
    ComponentSource,
    CollapsibleCode,
    PackageManagers,
    RelatedComponents,
    Step,
    Steps,
    TypeTable,
    File,
    Files,
    Folder,
    Accordion,
    Accordions,
    Tab,
    Tabs,
    ImageZoom,
    InlineTOC,
    Banner,
    OpenInPlayground,
    ComposeUsage,
  };
}
