import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "lms-forum-subscription-checker",
		compatibilityDate: "2025-10-16",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		workersDev: false,
		previewUrls: false,
		observability: {
			logs: {
				enabled: true,
				headSamplingRate: 1,
				invocationLogs: true,
			},
		},
		env: {
			IPQS_API_KEY: bindings.secret(),
			EMAILREP_API_KEY: bindings.secret(),
			EMAIL: bindings.sendEmail({
				destinationAddress: "lyrion@herger.net",
			}),
		},
	},
});
