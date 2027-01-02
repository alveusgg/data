/// <reference types="@types/node" />

import { z } from "zod";

import ambassadors, {
  type Ambassador,
  type AmbassadorKey,
} from "../src/ambassadors/core.ts";
import { isActiveAmbassadorKey } from "../src/ambassadors/filters.ts";
import { getSpecies } from "../src/ambassadors/species.ts";

// Compares the ambassador commands in Fossabot with the ambassador data, and prints what is out of date.
// This only reads the public command list (https://fossabot.com/alveus/commands), it never changes Fossabot.

const channelId = "532648814223507456"; // twitch.tv/alveus
const maxLength = 500; // Twitch chat message limit

const commandsSchema = z.object({
  commands: z.array(
    z.object({
      name: z.string(),
      aliases: z.array(z.string()).nullish(),
      response: z.string().nullish(),
      type: z.string(),
    }),
  ),
});

const camelToKebab = (str: string) =>
  str.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

const getResponse = (key: AmbassadorKey) => {
  const ambassador: Ambassador = ambassadors[key];
  const species = getSpecies(ambassador.species).name;

  // Some entries cover two animals, such as "Barbara / Baked Bean"
  const names = ambassador.name.split(" / ");
  const singular = species.replace(/(?<![su])s$/, "");
  const intro =
    names.length > 1
      ? `${names.join(" & ")} are ${species}.`
      : `${ambassador.name} is ${/^[aeiou]/i.test(singular) ? "an" : "a"} ${singular}.`;

  return `${intro} ${ambassador.mission} https://alveus.gg/${camelToKebab(key)}`;
};

// Emotes are not in the ambassador data, so keep any that are in the current response
const getEmotes = (response: string) =>
  response.match(/(?<!\S)alveus[A-Z0-9]\w*/g) ?? [];

const response = await fetch(
  `https://fossabot.com/api/v2/cached/channels/${channelId}/commands`,
  { headers: { "User-Agent": "AlveusGG/1.0" } },
);
if (!response.ok)
  throw new Error(
    `Failed to fetch Fossabot commands: ${response.status} ${response.statusText}`,
  );
const { commands } = commandsSchema.parse(await response.json());

const byName = new Map(commands.map((command) => [command.name, command]));
const byAlias = new Map(
  commands.flatMap((command) =>
    (command.aliases ?? []).map((alias) => [alias, command] as const),
  ),
);

const create: string[] = [];
const update: string[] = [];
const shared: string[] = [];
const unchanged: string[] = [];

const active = Object.keys(ambassadors).filter(isActiveAmbassadorKey);

const findByAlias = (key: AmbassadorKey) =>
  ambassadors[key].commands.flatMap((c) => byAlias.get(c) ?? [])[0];

for (const key of active) {
  const ambassador: Ambassador = ambassadors[key];
  const expected = getResponse(key);
  const [name] = ambassador.commands;
  if (!name) throw new Error(`No commands found for ${key}`);

  const aliased = findByAlias(key);
  const isShared =
    active.filter((k) => aliased && findByAlias(k) === aliased).length > 1;
  const own =
    ambassador.commands.flatMap((c) => byName.get(c) ?? [])[0] ??
    (isShared ? undefined : aliased);

  // Commands shared by a few ambassadors, such as !emus, are written by hand
  if (!own && aliased) {
    shared.push(`- ${ambassador.name}: \`!${aliased.name}\``);
    continue;
  }

  const current = own?.response ?? "";
  const next = [expected, ...getEmotes(current)].join(" ");
  if (next.length > maxLength)
    throw new Error(
      `Response for ${key} is ${next.length} characters, the limit is ${maxLength}`,
    );

  if (!own) {
    create.push(
      `### \`${ambassador.commands.map((c) => `!${c}`).join("`, `")}\`\n\n- New: ${next}`,
    );
    continue;
  }

  // Aliases that are only in Fossabot, such as !frog, are left alone
  const missing = ambassador.commands.filter(
    (c) => !byName.has(c) && !byAlias.has(c),
  );
  if (current.trim() === next && !missing.length) {
    unchanged.push(`- \`!${own.name}\``);
    continue;
  }

  update.push(
    [
      `### \`!${own.name}\``,
      "",
      ...(current.trim() === next
        ? []
        : [`- Now: ${current}`, `- New: ${next}`]),
      ...(missing.length
        ? [`- Missing aliases: ${missing.map((c) => `\`!${c}\``).join(", ")}`]
        : []),
    ].join("\n"),
  );
}

console.log(
  [
    `## Create (${create.length})`,
    ...create,
    `## Update (${update.length})`,
    ...update,
    `## Shared, check by hand (${shared.length})`,
    shared.join("\n"),
    `## Up to date (${unchanged.length})`,
    unchanged.join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n"),
);
