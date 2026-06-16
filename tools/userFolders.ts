import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { API } from "@hackmd/api";
import { z } from "zod";
import { hackmdFetch } from "../utils/apiHelper.js";
import {
  CreateFolderOptionsSchema,
  UpdateFolderOptionsSchema,
} from "../utils/schemas.js";

export function registerUserFoldersApiTools(server: McpServer, client: API) {
  server.tool(
    "list_user_folders",
    "List all folders in the user's workspace",
    {},
    {
      title: "List user folders",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async () => {
      try {
        const folders = await hackmdFetch(client, "/folders");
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
    "get_user_folder",
    "Get a single folder in the user's workspace",
    {
      folderId: z.string().describe("Folder ID"),
    },
    {
      title: "Get a user folder",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ folderId }) => {
      try {
        const folder = await hackmdFetch(client, `/folders/${folderId}`);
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
    "create_user_folder",
    "Create a new folder in the user's workspace",
    {
      payload: CreateFolderOptionsSchema.describe("Folder creation options"),
    },
    {
      title: "Create a user folder",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ payload }) => {
      try {
        const folder = await hackmdFetch(client, "/folders", "POST", payload);
        return {
          content: [
            {
              type: "text",
              text: `Folder created successfully:\n${JSON.stringify(folder, null, 2)}`,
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
    "update_user_folder",
    "Update a folder in the user's workspace",
    {
      folderId: z.string().describe("Folder ID"),
      payload: UpdateFolderOptionsSchema.describe("Folder update options"),
    },
    {
      title: "Update a user folder",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ folderId, payload }) => {
      try {
        const folder = await hackmdFetch(
          client,
          `/folders/${folderId}`,
          "PATCH",
          payload,
        );
        return {
          content: [
            {
              type: "text",
              text: `Folder ${folderId} updated successfully:\n${JSON.stringify(folder, null, 2)}`,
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
    "delete_user_folder",
    "Delete a folder in the user's workspace",
    {
      folderId: z.string().describe("Folder ID"),
    },
    {
      title: "Delete a user folder",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    },
    async ({ folderId }) => {
      try {
        await hackmdFetch(client, `/folders/${folderId}`, "DELETE");
        return {
          content: [
            { type: "text", text: `Folder ${folderId} deleted successfully` },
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
    "get_user_folder_order",
    "Get the personal folder ordering for the user's workspace",
    {},
    {
      title: "Get user folder order",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async () => {
      try {
        const order = await hackmdFetch(client, "/folders/folder-order");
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
    "update_user_folder_order",
    "Replace the personal folder ordering for the user's workspace",
    {
      order: z
        .record(z.string(), z.array(z.string()))
        .describe(
          "Folder order map: parent folder ID (or 'root') → ordered list of child folder IDs",
        ),
    },
    {
      title: "Update user folder order",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    async ({ order }) => {
      try {
        await hackmdFetch(client, "/folders/folder-order", "PUT", { order });
        return {
          content: [{ type: "text", text: "Folder order updated successfully" }],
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
