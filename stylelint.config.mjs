export default {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-declaration-strict-value"],
  overrides: [
    {
      files: ["src/app/styles/global.css"],
      rules: {
        "at-rule-no-unknown": [true, { ignoreAtRules: ["theme"] }],
        "selector-class-pattern": null,
        "no-descending-specificity": null,
        "selector-pseudo-element-colon-notation": null,
        "media-feature-range-notation": null,
        "rule-empty-line-before": null,
        "at-rule-empty-line-before": null,
        "import-notation": "string",
      },
    },
    {
      files: ["src/app/styles/tokens.css"],
      rules: { "value-keyword-case": null },
    },
    {
      files: ["src/**/*.module.css"],
      rules: {
        "selector-class-pattern": "^[a-z][A-Za-z0-9]*(?:--[a-z][A-Za-z0-9]*)?$",
        "selector-max-type": 0,
        "color-no-hex": true,
        "color-named": "never",
        "function-disallowed-list": [
          "rgb",
          "rgba",
          "hsl",
          "hsla",
          "hwb",
          "lab",
          "lch",
          "oklab",
          "oklch",
          "color",
        ],
        "scale-unlimited/declaration-strict-value": [
          ["/color/", "background", "border-color"],
          { ignoreValues: ["transparent", "currentColor", "inherit", "0", "none"] },
        ],
      },
    },
  ],
};
