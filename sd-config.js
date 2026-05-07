// Removido o module.exports, adicionado o export default
export default {
  source: ["src/tokens/**/*.json"],
  platforms: {
    web: {
      transformGroup: "css",
      buildPath: "build/web/",
      files: [
        {
          destination: "variables.css",
          format: "css/variables",
          options: {
            outputReferences: true,
          },
        },
      ],
    },
    mobile: {
      transformGroup: "js",
      buildPath: "build/mobile/",
      files: [
        {
          destination: "tokens.ts",
          format: "javascript/es6",
        },
      ],
    },
  },
};
