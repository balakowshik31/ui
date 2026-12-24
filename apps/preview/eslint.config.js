// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // Generated icon wrappers use deep package subpath exports that ESLint's
    // default node resolver does not map cleanly.
    files: [
      "src/components/design-system/icons/tabler.tsx",
      "src/components/design-system/icons/phosphor.tsx",
    ],
    rules: {
      "import/no-unresolved": "off",
    },
  },
  {
    // Reanimated SharedValue `.value` mutations and WeakMap-cached
    // Animated.createAnimatedComponent wrappers trigger React Compiler false positives.
    files: ["src/components/ui/motion.tsx"],
    rules: {
      "react-hooks/immutability": "off",
      "react-hooks/static-components": "off",
    },
  },
  {
    // React Compiler flags `year` (a primitive derived from `currentDate` state)
    // as potentially mutated inside the yearOptions useMemo dependency array.
    files: ["src/components/ui/calendar.tsx"],
    rules: {
      "react-hooks/preserve-manual-memoization": "off",
    },
  },
]);
