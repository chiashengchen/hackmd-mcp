import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { API } from "@hackmd/api";
import { z } from "zod";
import { hackmdFetch } from "../utils/apiHelper.js";

export function registerHistoryApiTools(server: McpServer, client: API) {
  server.tool(
    "get_history",
    "Get user's reading history",
    {
      limit: z
        .number()
        .optional()
        .describe("Maximum number of history items to return"),
    },
    {
      title: "Get a history of read notes",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ limit }) => {
      try {
        const path = limit !== undefined ? `/history?limit=${limit}` : "/history";
        const history = await hackmdFetch(client, path);
        return {
          content: [{ type: "text", text: JSON.stringify(history, null, 2) }],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );
}
