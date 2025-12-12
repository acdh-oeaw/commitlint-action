import base from "@acdh-oeaw/eslint-config";
import node from "@acdh-oeaw/eslint-config-node";
import { defineConfig } from "eslint/config";
import gitignore from "eslint-config-flat-gitignore";

const config = defineConfig(gitignore({ strict: false }), { ignores: ["dist/**"] }, base, node);

export default config;
