/**
 * TailwindEngine handles deterministic class ordering and conflict resolution.
 */
export class TailwindEngine {
  private static categories: Record<string, string[]> = {
    display: ["flex", "block", "inline-block", "grid", "hidden", "inline"],
    flexDir: ["flex-row", "flex-col", "flex-row-reverse", "flex-col-reverse"],
    fontSize: [
      "text-xs",
      "text-sm",
      "text-base",
      "text-lg",
      "text-xl",
      "text-2xl",
      "text-3xl",
      "text-4xl",
      "text-5xl",
      "text-6xl",
      "text-7xl",
      "text-8xl",
      "text-9xl",
    ],
    fontWeight: [
      "font-thin",
      "font-extralight",
      "font-light",
      "font-normal",
      "font-medium",
      "font-semibold",
      "font-bold",
      "font-extrabold",
      "font-black",
    ],
    textAlign: [
      "text-left",
      "text-center",
      "text-right",
      "text-justify",
      "text-start",
      "text-end",
    ],
  };

  /**
   * Merges new classes into an existing string, resolving conflicts.
   */
  static merge(
    existing: string,
    newClasses: string,
    breakpoint: string = "base",
  ): string {
    const classes = existing.split(" ").filter(Boolean);
    const updates = newClasses.split(" ").filter(Boolean);

    let result = [...classes];

    updates.forEach((u) => {
      const uWithBp = breakpoint === "base" ? u : `${breakpoint}:${u}`;
      const prefix = this.getPrefix(uWithBp);

      // Remove any existing class that conflicts with this prefix or category
      result = result.filter((c) => {
        if (this.getPrefix(c) === prefix) return false;

        // Check categories if it's a base class or same breakpoint
        const cBp = c.includes(":") ? c.split(":")[0] : "base";
        if (cBp === breakpoint) {
          const cVal = c.includes(":") ? c.split(":")[1] : c;
          const uVal = u;
          for (const cat in this.categories) {
            if (
              this.categories[cat].includes(cVal) &&
              this.categories[cat].includes(uVal)
            ) {
              return false;
            }
          }
        }
        return true;
      });

      result.push(uWithBp);
    });

    return result.join(" ");
  }

  /**
   * Extracts the property prefix (e.g., 'p' from 'p-4', 'md:text' from 'md:text-lg')
   */
  private static getPrefix(className: string): string {
    const parts = className.split("-");
    if (className.includes(":")) {
      const [responsive, ...rest] = className.split(":");
      const val = rest.join("-");

      // Special case for properties that don't have a clear prefix-value structure
      if (val.startsWith("text-")) {
        if (
          ["text-xs", "text-sm", "text-base", "text-lg", "text-xl"].some((s) =>
            val.startsWith(s),
          )
        )
          return `${responsive}:fontSize`;
        return `${responsive}:color`; // Rough approximation
      }

      return `${responsive}:${val.split("-")[0]}`;
    }

    if (className.startsWith("text-")) {
      if (
        ["text-xs", "text-sm", "text-base", "text-lg", "text-xl"].some((s) =>
          className.startsWith(s),
        )
      )
        return `fontSize`;
      return `color`;
    }

    return parts[0];
  }

  static sort(classes: string): string {
    return classes.split(" ").filter(Boolean).sort().join(" ");
  }

  /**
   * Helper to check if a node has a specific class or category value
   */
  static getValue(
    className: string,
    category: string,
    breakpoint: string = "base",
  ): string | null {
    const classes = className.split(" ").filter(Boolean);
    for (const c of classes) {
      const cBp = c.includes(":") ? c.split(":")[0] : "base";
      if (cBp === breakpoint) {
        const cVal = c.includes(":") ? c.split(":")[1] : c;
        if (this.categories[category]?.includes(cVal)) {
          return cVal;
        }
        // Fallback for prefix match if not in category
        if (category === "p" && cVal.startsWith("p-")) return cVal;
        if (category === "m" && cVal.startsWith("m-")) return cVal;
      }
    }
    return null;
  }
}
