import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Avro Docs",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "kb.dev.avro.cc",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Inter",
        body: "Inter",
        code: "JetBrains Mono",
      },
      colors: {
        // shadcn/ui "zinc" — light
        lightMode: {
          light: "#ffffff", // background
          lightgray: "#e4e4e7", // border (zinc-200)
          gray: "#71717a", // muted-foreground (zinc-500)
          darkgray: "#3f3f46", // body text (zinc-700)
          dark: "#09090b", // foreground (zinc-950)
          secondary: "#18181b", // primary / links (zinc-900)
          tertiary: "#52525b", // link hover (zinc-600)
          highlight: "rgba(244, 244, 245, 0.7)", // muted (zinc-100)
          textHighlight: "#fde68a88",
        },
        // shadcn/ui "zinc" — dark
        darkMode: {
          light: "#09090b", // background (zinc-950)
          lightgray: "#27272a", // border (zinc-800)
          gray: "#a1a1aa", // muted-foreground (zinc-400)
          darkgray: "#d4d4d8", // body text (zinc-300)
          dark: "#fafafa", // foreground (zinc-50)
          secondary: "#fafafa", // primary / links (zinc-50)
          tertiary: "#a1a1aa", // link hover (zinc-400)
          highlight: "rgba(39, 39, 42, 0.6)", // muted (zinc-800)
          textHighlight: "#b3aa0255",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
