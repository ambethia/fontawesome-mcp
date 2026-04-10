#!/usr/bin/env bun

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const FONTAWESOME_API = "https://api.fontawesome.com";

const SEARCH_QUERY = `
  query SearchIcons($query: String!, $first: Int) {
    search(version: "latest", query: $query, first: $first) {
      id
      label
      unicode
      familyStylesByLicense {
        free {
          family
          style
        }
        pro {
          family
          style
        }
      }
    }
  }
`;

async function searchIcons(query: string, first: number = 15) {
  const response = await fetch(FONTAWESOME_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: SEARCH_QUERY,
      variables: { query, first },
    }),
  });

  if (!response.ok) {
    throw new Error(`Font Awesome API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (data.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`);
  }

  return data.data.search;
}

const server = new McpServer({
  name: "fontawesome",
  version: "1.0.0",
});

server.tool(
  "search",
  "Search Font Awesome icons by keyword. Returns matching icon names, labels, unicode values, and available styles.",
  {
    query: z.string().describe("Search terms, e.g. 'coffee' or 'arrow right'"),
    first: z.number().int().min(1).max(100).optional().describe("Max number of results (default 15)"),
  },
  async ({ query, first }) => {
    const icons = await searchIcons(query, first);

    if (!icons || icons.length === 0) {
      return { content: [{ type: "text", text: `No icons found for "${query}".` }] };
    }

    const formatted = icons.map((icon: any) => {
      const freeStyles = icon.familyStylesByLicense?.free
        ?.map((s: any) => `${s.family}/${s.style}`)
        .join(", ") || "none";
      const proStyles = icon.familyStylesByLicense?.pro
        ?.map((s: any) => `${s.family}/${s.style}`)
        .join(", ") || "none";

      return [
        `**${icon.label}** (${icon.id})`,
        `  Unicode: ${icon.unicode}`,
        `  Free: ${freeStyles}`,
        `  Pro: ${proStyles}`,
      ].join("\n");
    });

    return {
      content: [{ type: "text", text: formatted.join("\n\n") }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
