// Local Oxlint rules. Loaded through `jsPlugins` in .oxlintrc.json.

/** `func-style` skips `export default function`; this covers it. */
const noDefaultFunctionDeclaration = {
  meta: {
    type: "suggestion",
    messages: {
      arrow:
        "Declare an arrow function with `const`, then `export default` it by name.",
    },
  },
  create: (context) => ({
    ExportDefaultDeclaration: (node) => {
      if (node.declaration.type === "FunctionDeclaration") {
        context.report({ node, messageId: "arrow" });
      }
    },
  }),
};

export default {
  meta: { name: "local" },
  rules: { "no-default-function-declaration": noDefaultFunctionDeclaration },
};
