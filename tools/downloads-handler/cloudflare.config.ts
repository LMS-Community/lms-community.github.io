import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "lms-downloads-handler",
		compatibilityDate: "2026-12-17",
		entrypoint: "src/index.ts",
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: true,
			headSamplingRate: 1,
		},
		triggers: [
			triggers.fetch({
				pattern: "*.lyrion.org/downloads/listing/archive/*",
				zone: "lyrion.org",
			}),
			triggers.fetch({
				pattern: "lyrion.org/downloads/listing/archive/*",
				zone: "lyrion.org",
			}),
		],
		env: {
			DOWNLOADS_BUCKET: bindings.r2({
				name: "downloads",
				jurisdiction: "eu",
				dev: {
					remote: true,
				},
			}),
		},
	},
});
