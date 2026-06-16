import { z } from "zod";
import { DEFAULT_HACKMD_API_URL } from "./constants.js";

export const ConfigSchema = z.object({
  hackmdApiToken: z
    .string()
    .describe("HackMD API token for authenticated requests"),
  hackmdApiUrl: z
    .string()
    .optional()
    .describe(`HackMD API URL (defaults to ${DEFAULT_HACKMD_API_URL})`),
});

// Local type definitions to match HackMD API types
enum NotePermissionRole {
  OWNER = "owner",
  SIGNED_IN = "signed_in",
  GUEST = "guest",
}

enum CommentPermissionType {
  DISABLED = "disabled",
  FORBIDDEN = "forbidden",
  OWNERS = "owners",
  SIGNED_IN_USERS = "signed_in_users",
  EVERYONE = "everyone",
}

export const CreateNoteOptionsSchema = z.object({
  title: z.string().optional().describe("Note title"),
  content: z.string().optional().describe("Note content"),
  readPermission: z
    .enum([
      NotePermissionRole.OWNER,
      NotePermissionRole.SIGNED_IN,
      NotePermissionRole.GUEST,
    ])
    .optional()
    .describe("Read permission"),
  writePermission: z
    .enum([
      NotePermissionRole.OWNER,
      NotePermissionRole.SIGNED_IN,
      NotePermissionRole.GUEST,
    ])
    .optional()
    .describe("Write permission"),
  commentPermission: z
    .enum([
      CommentPermissionType.DISABLED,
      CommentPermissionType.FORBIDDEN,
      CommentPermissionType.OWNERS,
      CommentPermissionType.SIGNED_IN_USERS,
      CommentPermissionType.EVERYONE,
    ])
    .optional()
    .describe("Comment permission"),
  permalink: z.string().optional().describe("Custom permalink"),
});

export const UpdateNoteOptionsSchema = z.object({
  title: z.string().optional().describe("Note title"),
  content: z.string().optional().describe("Note content"),
  tags: z.array(z.string()).optional().describe("Note tags"),
  description: z.string().optional().describe("Note description"),
  readPermission: z
    .enum([
      NotePermissionRole.OWNER,
      NotePermissionRole.SIGNED_IN,
      NotePermissionRole.GUEST,
    ])
    .optional()
    .describe("Read permission"),
  writePermission: z
    .enum([
      NotePermissionRole.OWNER,
      NotePermissionRole.SIGNED_IN,
      NotePermissionRole.GUEST,
    ])
    .optional()
    .describe("Write permission"),
  permalink: z.string().optional().describe("Custom permalink"),
  parentFolderId: z.string().optional().describe("Parent folder ID"),
});

export const CreateFolderOptionsSchema = z.object({
  name: z.string().describe("Folder name"),
  icon: z
    .string()
    .optional()
    .describe(
      "Folder icon as emoji unified codepoint (e.g. '1F525' for 🔥, '2764-FE0F' for ❤️)",
    ),
  color: z
    .string()
    .optional()
    .describe("Folder display color in hex format (e.g. '#FF6B6B')"),
  description: z.string().optional().describe("Folder description"),
  parentFolderId: z.string().optional().describe("Parent folder ID"),
});

export const UpdateFolderOptionsSchema = z.object({
  name: z.string().optional().describe("Folder name"),
  icon: z
    .string()
    .nullable()
    .optional()
    .describe("Folder icon as emoji unified codepoint (null to remove)"),
  color: z
    .string()
    .nullable()
    .optional()
    .describe("Folder display color in hex format (null to remove)"),
  description: z
    .string()
    .nullable()
    .optional()
    .describe("Folder description (null to remove)"),
  parentFolderId: z
    .string()
    .nullable()
    .optional()
    .describe("Parent folder ID (null to move to root)"),
});
