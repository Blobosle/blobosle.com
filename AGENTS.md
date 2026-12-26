# Agents.md

## General

- Do not change things that the user has not specified that they need changing. Do not change things that do not need changing.

## Modules

- Make sure that you implement things in a modularized way using multiple files/directories as you see fit to make sure that the code is as cohesive and loosely coupled as possible.

- Orient the design to facilitate a future agent to only need to modify one file when implementing a fix or adding one file when implementing a feature (module).

## Styling

For the entire frontend of the project I want you to make sure to follow these rules when doing design:

- Use tailwindCSS for everything except for animation, in which case use CSS.

- When using tailwindCSS make sure that every utility class used is as simple/human readable as possible. You are only allowed to use more complex utility classes iff it is strictly required.

- Avoid using magic numbers in your utility classes as much as possible.

## Tailwind simplification

- Start with built-in utilities. Use the shortest clear equivalent that preserves the design, such as `aspect-4/5` instead of `aspect-[4/5]`. Never round a value to fit the default scale.
- Check `client/src/index.css` before adding a new name. Reuse existing theme tokens, utilities, and variants.
- Give repeated values and complex formulas meaningful names in `@theme`. For example, use `max-w-letter` for the letter width and `text-tablet-name` for the responsive cover size. Use `@theme inline` when a formula must resolve on the element, especially with `em` or container units.
- Use `@utility` for a repeated combination of styles, such as `focus-ring`. Use `@custom-variant` for a shared condition, such as `group-engaged` for group hover or keyboard focus. Keep simple, one-off styles in the component.
- Keep arbitrary values only when they express a necessary detail more clearly than a built-in utility or named token. Avoid replacing a readable measurement with an opaque scale number.
- Group long class lists by purpose and breakpoint. Put base styles first, then responsive and interaction overrides. Remove redundant classes and unused tokens as part of the change.
- Preserve layout, typography, colors, and interaction states during cleanup. Compare generated CSS before and after, paying attention to breakpoint boundaries, rule order, hover, keyboard focus, and reduced motion. Run the client build and tests.

## Error checking

- Make error checks simple/minimal and do not implement them unless they are strictly needed.


