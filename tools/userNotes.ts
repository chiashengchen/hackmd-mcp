import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { API } from "@hackmd/api";
import { z } from "zod";
import {
  CreateNoteOptionsSchema,
  UpdateNoteOptionsSchema,
} from "../utils/schemas.js";
import { hackmdFetch } from "../utils/apiHelper.js";

export function registerUserNotesApiTools(server: McpServer, client: API) {
  // Tool: List user's notes
  server.tool(
    "list_user_notes",
    "List all notes owned by the user",
    {},
    {
      title: "Get a list of notes in the user's workspace",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async () => {
      try {
        const notes = await client.getNoteList();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(notes, null, 2),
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

  // Tool: Get note by ID
  server.tool(
    "get_note",
    "Get a note by its ID",
    {
      noteId: z.string().describe("Note ID"),
    },
    {
      title: "Get a note",
      readOnlyHint: true,
      openWorldHint: true,
    },
    async ({ noteId }) => {
      try {
        const note = await client.getNote(noteId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(note, null, 2),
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

  // Tool: Create a new note
  server.tool(
    "create_note",
    "Create a new note",
    {
      payload: CreateNoteOptionsSchema.describe("Create note options"),
    },
    {
      title: "Create a note",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ payload }) => {
      try {
        const note = await client.createNote(payload);
        return {
          content: [
            {
              type: "text",
              text: `Note created successfully:\n${JSON.stringify(note, null, 2)}`,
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

  // Tool: Update a note
  server.tool(
    "update_note",
    "Update an existing note",
    {
      noteId: z.string().describe("Note ID"),
      payload: UpdateNoteOptionsSchema.describe("Update note options"),
    },
    {
      title: "Update a note",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ noteId, payload }) => {
      try {
        const result = await hackmdFetch(client, `/notes/${noteId}`, "PATCH", payload);
        return {
          content: [
            {
              type: "text",
              text: `Note ${noteId} updated successfully:\n${JSON.stringify(result, null, 2)}`,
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

  // Tool: Delete a note
  server.tool(
    "delete_note",
    "Delete a note",
    {
      noteId: z.string().describe("Note ID"),
    },
    {
      title: "Delete a note",
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    },
    async ({ noteId }) => {
      try {
        const result = await client.deleteNote(noteId);
        return {
          content: [
            {
              type: "text",
              text: `Note ${noteId} deleted successfully:\n${JSON.stringify(result, null, 2)}`,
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

  // Tool: Upload image to a note
  server.tool(
    "upload_note_image",
    "Upload an image to a note and get back the image URL",
    {
      noteId: z.string().describe("Note ID"),
      base64Image: z.string().describe("Base64-encoded image data"),
      contentType: z
        .string()
        .describe("Image MIME type (e.g. 'image/png', 'image/jpeg')"),
      filename: z
        .string()
        .optional()
        .describe("Filename for the uploaded image"),
    },
    {
      title: "Upload a note image",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    async ({ noteId, base64Image, contentType, filename }) => {
      try {
        const buffer = Buffer.from(base64Image, "base64");
        const blob = new Blob([buffer], { type: contentType });
        const formData = new FormData();
        formData.append("image", blob, filename ?? "image");
        const result = await hackmdFetch(
          client,
          `/notes/${noteId}/images`,
          "POST",
          formData,
        );
        return {
          content: [
            {
              type: "text",
              text: `Image uploaded successfully:\n${JSON.stringify(result, null, 2)}`,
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
}
