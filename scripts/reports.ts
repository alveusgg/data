/// <reference types="@types/node" />

import { registerHooks } from "node:module";

import ambassadors, { type AmbassadorKey } from "../src/ambassadors/core.ts";
import { isActiveAmbassadorKey } from "../src/ambassadors/filters.ts";
import { getSpecies } from "../src/ambassadors/species.ts";
import { getAmbassadorEpisodes } from "../src/animal-quest.ts";

// Stub asset imports, as Node.js cannot load them, so we can access the image and sound data
registerHooks({
  load: (url, context, nextLoad) =>
    /\.(png|jpe?g|mp3)$/.test(url)
      ? {
          format: "module",
          source: `export default ${JSON.stringify(url)};`,
          shortCircuit: true,
        }
      : nextLoad(url, context),
});
const { ambassadorIconImages } = await import("../src/ambassadors/images.ts");
const { getAmbassadorSounds } = await import("../src/ambassadors/sounds.ts");

const active = Object.keys(ambassadors).filter(isActiveAmbassadorKey);

const section = ({
  title,
  description,
  complete,
  missing,
}: {
  title: string;
  description: (count: number) => string;
  complete: string;
  missing: AmbassadorKey[];
}) =>
  [
    `## ${title}`,
    "",
    ...(missing.length
      ? [
          description(missing.length),
          "",
          ...missing.map((key) => {
            const ambassador = ambassadors[key];
            return `- ${ambassador.name} (\`${key}\`, ${getSpecies(ambassador.species).name})`;
          }),
        ]
      : [`${complete} :tada:`]),
  ].join("\n");

const plural = (count: number, singular: string, plural: string) =>
  `${count} active ${count === 1 ? singular : plural}`;

console.log(
  [
    "This issue lists active ambassadors that are missing data.",
    section({
      title: "Missing facts",
      description: (count) =>
        `The following ${plural(count, "ambassador does", "ambassadors do")} not have a \`fact\` in \`src/ambassadors/core.ts\`:`,
      complete: "All active ambassadors have a fact!",
      missing: active.filter((key) => !("fact" in ambassadors[key])),
    }),
    section({
      title: "Missing playlists",
      description: (count) =>
        `The following ${plural(count, "ambassador does", "ambassadors do")} not have a \`playlist\` in \`src/ambassadors/core.ts\`:`,
      complete: "All active ambassadors have a playlist!",
      missing: active.filter((key) => !("playlist" in ambassadors[key])),
    }),
    section({
      title: "Missing Animal Quest episodes",
      description: (count) =>
        `The following ${plural(count, "ambassador is", "ambassadors are")} not in any Animal Quest episode in \`src/animal-quest.ts\`:`,
      complete: "All active ambassadors are in an Animal Quest episode!",
      missing: active.filter((key) => !getAmbassadorEpisodes(key)),
    }),
    section({
      title: "Missing icons",
      description: (count) =>
        `The following ${plural(count, "ambassador does", "ambassadors do")} not have an icon in \`src/ambassadors/images.ts\`:`,
      complete: "All active ambassadors have an icon!",
      missing: active.filter((key) => !ambassadorIconImages[key]),
    }),
    section({
      title: "Missing sounds",
      description: (count) =>
        `The following ${plural(count, "ambassador does", "ambassadors do")} not have a sound in \`src/ambassadors/sounds.ts\`:`,
      complete: "All active ambassadors have a sound!",
      missing: active.filter((key) => !getAmbassadorSounds(key)),
    }),
  ].join("\n\n"),
);
