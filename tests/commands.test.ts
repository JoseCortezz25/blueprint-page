import { readdirSync, readFileSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(resolve(path), "utf8");

describe("shared design command contracts", () => {
  it("exposes every project skill from the same canonical directory", () => {
    for (const skill of readdirSync(".agents/skills")) {
      const canonical = resolve(`.agents/skills/${skill}/SKILL.md`);
      expect(realpathSync(`.claude/skills/${skill}/SKILL.md`)).toBe(canonical);
      expect(realpathSync(`.opencode/skills/${skill}/SKILL.md`)).toBe(
        canonical,
      );
    }
  });

  for (const command of ["figma-to-code", "ui-to-json"]) {
    it(`${command} routes both providers to one skill`, () => {
      const canonical = resolve(`.agents/skills/${command}/SKILL.md`);
      for (const provider of [".claude", ".opencode"]) {
        expect(realpathSync(`${provider}/skills/${command}/SKILL.md`)).toBe(
          canonical,
        );
        const adapter = read(`${provider}/commands/${command}.md`);
        expect(adapter).toContain(`.agents/skills/${command}/SKILL.md`);
        expect(adapter).toContain("$ARGUMENTS");
      }
      const body = (provider: string) =>
        read(`${provider}/commands/${command}.md`)
          .split("---")
          .slice(2)
          .join("---");
      expect(body(".claude")).toBe(body(".opencode"));
    });
  }

  it("preserves token resolution without a Next.js style path", () => {
    const contract = read(".agents/skills/figma-to-code/SKILL.md");
    for (const requirement of [
      "src/styles/global.css",
      "@theme inline",
      ":root",
      ".dark",
      "--brand/red",
      "--color-brand-red",
      "bg-brand-red",
      "--text-heading-l",
      "text-heading-l",
      "@apply",
      "Unresolved",
    ]) {
      expect(contract).toContain(requirement);
    }
    expect(contract).not.toContain("src/app/globals.css");
  });

  it("keeps prompt iteration and file authorization explicit", () => {
    const contract = read(".agents/skills/ui-to-json/SKILL.md");
    for (const requirement of [
      "web_structure",
      "dimensions_and_style",
      "general_style",
      "input_fields",
      "functionality",
      "complete JSON",
      "explicitly requests saving",
      ".claude/ui-to-json-output.json",
      ".opencode/ui-to-json-output.json",
      "one focused question",
    ]) {
      expect(contract).toContain(requirement);
    }
  });

  it("provides a parseable web_structure reference for both adapters", () => {
    const fixturePath = "tests/fixtures/ui-to-json-output.json";
    const fixture = JSON.parse(read(fixturePath));
    const structure = fixture.web_structure;
    expect(Object.keys(structure)).toEqual([
      "header",
      "hero_section",
      "form",
      "footer",
    ]);
    expect(structure.header.dimensions_and_style).toHaveProperty("background");
    expect(structure.header.elements[0]).toHaveProperty("general_style");
    expect(structure.hero_section.content.text_column.title.text).toBe(
      "Make room for better work",
    );
    expect(structure.form.input_fields.style).toHaveProperty("field");
    expect(structure.form.functionality).toContain("validation");
    expect(structure.footer.sections.length).toBeGreaterThan(0);
    expect(read(".agents/skills/ui-to-json/SKILL.md")).toContain(fixturePath);
  });
});
