import {
  definePluginEntry,
  type OpenClawPluginApi,
} from "openclaw/plugin-sdk/plugin-entry";
import { clampRequestedLimit, resolvePluginConfig } from "./config.js";
import { loadCpvEntries } from "./dataset.js";
import { buildSearchPayload, formatPayloadAsText } from "./format.js";
import { searchEntries } from "./search.js";
import type { SearchCpvParams } from "./types.js";

const toolParameters = {
  type: "object",
  additionalProperties: false,
  properties: {
    query: {
      type: "string",
      description:
        "CPV code fragment or natural-language description to search for.",
    },
    limit: {
      type: "integer",
      minimum: 1,
      maximum: 50,
      description: "Maximum number of matches to return.",
    },
  },
  required: ["query"],
} as const;

export default definePluginEntry({
  id: "cpv-search",
  name: "CPV Search",
  description: "Local CPV lookup tool and /cpv command for OpenClaw.",
  register(api: OpenClawPluginApi) {
    const config = resolvePluginConfig(api.pluginConfig);

    api.registerTool({
      name: "search_cpv",
      label: "Search CPV",
      description:
        "Search the bundled Polish CPV dataset by code or description.",
      parameters: toolParameters,
      async execute(_toolCallId: string, params: SearchCpvParams) {
        const payload = await runSearch(params, config, api);
        return {
          content: [
            {
              type: "text" as const,
              text: formatPayloadAsText(payload),
            },
          ],
          details: payload,
        };
      },
    });

    api.registerCommand({
      name: "cpv",
      description: "Search bundled CPV codes by text or code.",
      acceptsArgs: true,
      handler: async (ctx: { args?: string }) => {
        const query = ctx.args?.trim() ?? "";

        if (!query) {
          return {
            text: "Usage: /cpv <query>\nExample: /cpv cleaning services",
          };
        }

        const payload = await runSearch({ query }, config, api);
        return {
          text: formatPayloadAsText(payload),
        };
      },
    });

    api.logger.info?.(
      "[cpv-search] Registered search_cpv tool and /cpv command",
    );
  },
});

async function runSearch(
  params: SearchCpvParams,
  config: ReturnType<typeof resolvePluginConfig>,
  api: OpenClawPluginApi,
) {
  const query = params.query?.trim() ?? "";

  if (!query) {
    throw new Error("query is required");
  }

  const limit = clampRequestedLimit(params.limit, config);
  const entries = await loadCpvEntries();
  const matches = searchEntries(entries, query, limit);

  api.logger.debug?.(
    `[cpv-search] Search query: ${query}; returned: ${matches.length}`,
  );

  return buildSearchPayload(query, matches);
}
