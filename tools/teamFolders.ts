import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { API } from "@hackmd/api";
import { z } from "zod";
import { hackmdFetch } from "../utils/apiHelper.js";
import {
  CreateFolderOptionsSchema,
  UpdateFolderOptionsSchema,
} from "../utils/schemas.js";

export function registerTeamFoldersApiTools(server: McpServer, client: API) {
  server.tool(
    "list_team_folders",
    "List all folders in a team workspace",
    {
      teamPath: z.string().describe("Team path"),
    },
    {
      title: "List team folders",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ teamPath }) => {
      try {
        const folders = await hackmdFetch(
          client,
          `/teams/${teamPath}/folders`,
        );
        return {
          content: [{ type: "text", text: JSON.stringify(folders, null, 2) }],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "get_team_folder",
    "Get a single folder in a team workspace",
    {
      teamPath: z.string().describe("Team path"),
      folderId: z.string().describe("Folder ID"),
    },
    {
      title: "Get a team folder",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ teamPath, folderId }) => {
      try {
        const folder = await hackmdFetch(
          client,
          `/teams/${teamPath}/folders/${folderId}`,
        );
        return {
          content: [{ type: "text", text: JSON.stringify(folder, null, 2) }],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "create_team_folder",
    "Create a new folder in a team workspace",
    {
      teamPath: z.string().describe("Team path"),
      payload: CreateFolderOptionsSchema.describe("Folder creation options"),
    },
    {
      title: "Create a team folder",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ teamPath, payload }) => {
      try {
        const folder = await hackmdFetch(
          client,
          `/teams/${teamPath}/folders`,
          "POST",
          payload,
        );
        return {
          content: [
            {
              type: "text",
              text: `Team folder created successfully:\n${JSON.stringify(folder, null, 2)}`,
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "update_team_folder",
    "Update a folder in a team workspace",
    {
      teamPath: z.string().describe("Team path"),
      folderId: z.string().describe("Folder ID"),
      payload: UpdateFolderOptionsSchema.describe("Folder update options"),
    },
    {
      title: "Update a team folder",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ teamPath, folderId, payload }) => {
      try {
        const folder = await hackmdFetch(
          client,
          `/teams/${teamPath}/folders/${folderId}`,
          "PATCH",
          payload,
        );
        return {
          content: [
            {
              type: "text",
              text: `Team folder ${folderId} updated successfully:\n${JSON.stringify(folder, null, 2)}`,
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "delete_team_folder",
    "Delete a folder in a team workspace",
    {
      teamPath: z.string().describe("Team path"),
      folderId: z.string().describe("Folder ID"),
    },
    {
      title: "Delete a team folder",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    },
    async ({ teamPath, folderId }) => {
      try {
        await hackmdFetch(
          client,
          `/teams/${teamPath}/folders/${folderId}`,
          "DELETE",
        );
        return {
          content: [
            {
              type: "text",
              text: `Team folder ${folderId} deleted successfully`,
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "get_team_folder_order",
    "Get the personal folder ordering for a team workspace",
    {
      teamPath: z.string().describe("Team path"),
    },
    {
      title: "Get team folder order",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ teamPath }) => {
      try {
        const order = await hackmdFetch(
          client,
          `/teams/${teamPath}/folders/folder-order`,
        );
        return {
          content: [{ type: "text", text: JSON.stringify(order, null, 2) }],
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
          isError: true,
        };
      }
    },
  );

  server.tool(
    "update_team_folder_order",
    "Replace the personal folder ordering for a team workspace",
    {
      teamPath: z.string().describe("Team path"),
      order: z
        .record(z.string(), z.array(z.string()))
        .describe(
          "Folder order map: parent folder ID (or 'root') → ordered list of child folder IDs",
        ),
    },
    {
      title: "Update team folder order",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    async ({ teamPath, order }) => {
      try {
        await hackmdFetch(
          client,
          `/teams/${teamPath}/folders/folder-order`,
          "PUT",
          { order },
        );
        return {
          content: [
            { type: "text", text: "Team folder order updated successfully" },
          ],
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
