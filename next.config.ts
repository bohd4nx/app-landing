import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const config: NextConfig = {
	output: "export",
	images: { unoptimized: true },
	trailingSlash: true,
	reactStrictMode: true,
	// Next writes an AGENTS.md into the repo on every dev start otherwise.
	agentRules: false,
	experimental: { agentUpgrade: false },
	compiler: {
		removeConsole: { exclude: ["error"] },
	},
};

export default createNextIntlPlugin("./src/i18n/request.ts")(config);
