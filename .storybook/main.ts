import type { StorybookConfig } from "@storybook/react-vite";
import remarkGfm from "remark-gfm";

const config: StorybookConfig = {
	stories: ["../stories/*.mdx", "../stories/*.stories.@(js|jsx|mjs|ts|tsx)"],
	addons: ["@storybook/addon-onboarding", {
        name: "@storybook/addon-docs",
        options: {
            mdxPluginOptions: {
                mdxCompileOptions: {
                    remarkPlugins: [remarkGfm],
                },
            },
        },
    }, "@storybook/addon-mcp", "@storybook/addon-vitest"],
	framework: {
		name: "@storybook/react-vite",
		options: {},
	},
};
export default config;
