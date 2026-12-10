import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "socaf-revisione",
		entrypoint,
		compatibilityDate: "2026-12-01",
		env: {
			DB: bindings.d1({ id: "f962b5d4-2a95-42e9-9202-24c5f5d5f3f3", name: "socaf-revisione" }),
		},
	},
});
