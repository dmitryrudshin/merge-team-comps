import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      curly: ["error"],
      "func-style": ["error", "declaration"],
      "no-console": ["warn"],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*/*"],
              message:
                "Please import from the feature root instead (e.g. '@/features/users'). Deep imports violate feature encapsulation.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
