// Writes the icons listed in SkillList.jsx to src/assets/skills, so the page
// does not have to download the whole icon library.
//   node scripts/skill-icons.mjs
import { readFileSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as simpleIcons from "simple-icons";
import StackIcon from "tech-stack-icons";

// Missing in tech-stack-icons, or too pale there to see on white
const fromSimpleIcons = { gsap: { ...simpleIcons.siGreensock, hex: "6FAE00" }, leaflet: simpleIcons.siLeaflet, maplibre: simpleIcons.siMaplibre };

const out = new URL("../src/assets/skills/", import.meta.url);
const list = readFileSync(new URL("../src/sections/common/SkillList.jsx", import.meta.url), "utf8");
const names = [...list.matchAll(/icon="([^"]+)"/g)].map((match) => match[1]).filter((name) => name !== "python");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const name of names) {
  const simple = fromSimpleIcons[name];
  if (simple) {
    writeFileSync(new URL(`${name}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#${simple.hex}" stroke="#${simple.hex}" stroke-width="${name === "gsap" ? 0.7 : 0}" d="${simple.path}"/></svg>`);
    continue;
  }
  const [light, dark] = ["light", "dark"].map((variant) => {
    const html = renderToStaticMarkup(createElement(StackIcon, { name, variant }));
    const svg = html.match(/<svg[\s\S]*<\/svg>/)?.[0];
    if (!svg) throw new Error(`No icon for ${name}`);
    return svg.includes("xmlns=") ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  });
  const file = name.replaceAll("+", "p");
  writeFileSync(new URL(`${file}.svg`, out), light);
  if (dark !== light) writeFileSync(new URL(`${file}-dark.svg`, out), dark);
}
console.log(`${names.length} icons`);
