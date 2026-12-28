import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "lms-bug-search",
		compatibilityDate: "2026-12-17",
		entrypoint: "src/index.ts",
		workersDev: true,
		previewUrls: false,
		observability: {
			enabled: true,
			headSamplingRate: 1,
		},
		env: {
			BUGS_DB: bindings.d1({
				name: "lms-bugs-archive",
				id: "5afba335-d32c-4a4f-8098-ae7c21f837ac",
			}),
		},
	},
});
