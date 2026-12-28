import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "lms-site-preview",
		compatibilityDate: "2026-12-17",
		entrypoint: "src/index.ts",
		workersDev: true,
		previewUrls: false,
		observability: {
			enabled: true,
			headSamplingRate: 1,
		},
		domains: [
			"preview.lyrion.org",
		],
		env: {
			PREVIEW: bindings.r2({
				name: "site-preview",
				jurisdiction: "eu",
				dev: {
					remote: true,
				},
			}),
		},
	},
});
