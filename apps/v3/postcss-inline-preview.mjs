const INLINE_PREVIEW_SELECTOR = '[data-preview-inline="true"]';
const INLINE_PREVIEW_PORTAL_SELECTOR = `body:has(${INLINE_PREVIEW_SELECTOR}) > div:is([data-state], [tabindex="0"], [data-radix-popper-content-wrapper])`;
const INLINE_PREVIEW_SCOPE = `:is(${INLINE_PREVIEW_SELECTOR}, ${INLINE_PREVIEW_PORTAL_SELECTOR})`;

/**
 * React Native Web injects unlayered atomic base styles after Tailwind's named
 * utility layer. Unlayered rules win the cascade even when a utility selector
 * is more specific, so RN defaults can erase backgrounds, borders, positioning,
 * and text colors inside inline previews.
 *
 * Clone generated utility rules outside the layer and scope them with `:is()`
 * to both the inline host and Radix's direct-body portal roots. Grouping the
 * four scopes keeps CSS output compact while avoiding elevating utilities
 * across the rest of the documentation page. The extra specificity beats RN
 * Web's atomic classes while normal inline and Reanimated styles still win.
 */
function inlinePreviewSpecificity() {
  return {
    postcssPlugin: "lvcn-inline-preview-specificity",
    OnceExit(root) {
      const elevated = [];

      root.walkAtRules("layer", (layer) => {
        if (layer.params.trim() !== "utilities") return;

        layer.walkRules((rule) => {
          const conditionalAncestors = [];
          let parent = rule.parent;
          let nestedInRule = false;
          let insideKeyframes = false;

          while (parent && parent !== layer) {
            if (parent.type === "rule") nestedInRule = true;
            if (parent.type === "atrule") {
              if (/keyframes$/i.test(parent.name)) insideKeyframes = true;
              conditionalAncestors.push(parent);
            }
            parent = parent.parent;
          }

          if (parent !== layer || nestedInRule || insideKeyframes) return;

          let elevatedNode = rule.clone({
            selector: rule.selectors
              .map((selector) => `${INLINE_PREVIEW_SCOPE} ${selector}`)
              .join(", "),
          });

          for (const ancestor of conditionalAncestors) {
            const wrapper = ancestor.clone({ nodes: [] });
            wrapper.append(elevatedNode);
            elevatedNode = wrapper;
          }

          elevated.push(elevatedNode);
        });
      });

      if (elevated.length === 0) return;
      for (const node of elevated) root.append(node);

      // RN Web gives direct-body Portal roots z-index: 0. The documentation
      // layout is itself a z-index: 10 stacking context, so non-modal portals
      // can be correctly positioned yet still paint and hit-test behind it.
      // Elevate only the portal roots already scoped to an inline preview.
      root.append({
        selector: INLINE_PREVIEW_PORTAL_SELECTOR,
        nodes: [
          { prop: "position", value: "relative" },
          { prop: "z-index", value: "100", important: true },
        ],
      });
    },
  };
}

inlinePreviewSpecificity.postcss = true;

export default inlinePreviewSpecificity;
