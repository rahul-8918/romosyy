import { z } from "zod";

// Room gender types
export const RoomGender = {
  BOYS: "boys",
  GIRLS: "girls",
  MIXED: "mixed",
} as const;

export type RoomGenderType = typeof RoomGender[keyof typeof RoomGender];

// Room tags
export const RoomTag = {
  RANDOM: "random",
  CRUSH: "crush",
  GAMING: "gaming",
  STUDY: "study",
  MUSIC: "music",
  FUN: "fun",
  FRIENDSHIP: "friendship",
} as const;

export type RoomTagType = typeof RoomTag[keyof typeof RoomTag];

// Message media types
export const MediaType = {
  TEXT: "text",
  IMAGE: "image",
  VIDEO: "video",
  VOICE: "voice",
  FILE: "file",
} as const;

export type MediaTypeValue = typeof MediaType[keyof typeof MediaType];

// User schema
export const userSchema = z.object({
  id: z.string(),
  nickname: z.string().min(3).max(20),
  avatar: z.string(),
  level: z.number().default(1),
  xp: z.number().default(0),
  bio: z.string().max(200).optional(),
  strikes: z.number().default(0),
  banned: z.boolean().default(false),
  blockedUsers: z.array(z.string()).default([]),
  createdAt: z.number(),
});

export type User = z.infer<typeof userSchema>;

export const insertUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;

// Room schema
export const roomSchema = z.object({
  id: z.string(),
  code: z.string().length(6),
  name: z.string().min(3).max(50),
  creatorId: z.string(),
  gender: z.enum([RoomGender.BOYS, RoomGender.GIRLS, RoomGender.MIXED]),
  tags: z.array(z.string()),
  isPublic: z.boolean().default(true),
  participants: z.array(z.string()).default([]),
  messageCount: z.number().default(0),
  createdAt: z.number(),
});

export type Room = z.infer<typeof roomSchema>;

export const insertRoomSchema = roomSchema.omit({
  id: true,
  createdAt: true,
  participants: true,
  messageCount: true,
});

export type InsertRoom = z.infer<typeof insertRoomSchema>;

// Message schema
export const messageSchema = z.object({
  id: z.string(),
  roomId: z.string(),
  senderId: z.string(),
  senderNickname: z.string(),
  senderAvatar: z.string(),
  text: z.string().max(2000).optional(),
  mediaType: z.enum([MediaType.TEXT, MediaType.IMAGE, MediaType.VIDEO, MediaType.VOICE, MediaType.FILE]),
  mediaUrl: z.string().optional(),
  mediaName: z.string().optional(),
  mediaSize: z.number().optional(),
  flagged: z.boolean().default(false),
  createdAt: z.number(),
});

export type Message = z.infer<typeof messageSchema>;

export const insertMessageSchema = messageSchema.omit({
  id: true,
  createdAt: true,
  flagged: true,
});

export type InsertMessage = z.infer<typeof insertMessageSchema>;

// Typing indicator
export const typingIndicatorSchema = z.object({
  roomId: z.string(),
  userId: z.string(),
  nickname: z.string(),
  timestamp: z.number(),
});

export type TypingIndicator = z.infer<typeof typingIndicatorSchema>;

// Report schema
export const reportSchema = z.object({
  id: z.string(),
  reporterId: z.string(),
  reportedUserId: z.string(),
  roomId: z.string(),
  messageId: z.string().optional(),
  reason: z.string(),
  createdAt: z.number(),
});

export type Report = z.infer<typeof reportSchema>;

// XP levels configuration
export const XP_PER_MESSAGE = 2;
export const XP_PER_MEDIA = 5;
export const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500, 750, 1100, 1500, 2000, 2600, 3300];
export const BADGE_LEVELS = [10, 25, 50];

// Helper to calculate level from XP
export function getLevelFromXP(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
}

// Helper to get XP needed for next level
export function getXPForNextLevel(currentXP: number): number {
  const currentLevel = getLevelFromXP(currentXP);
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  }
  return LEVEL_THRESHOLDS[currentLevel];
}

// Avatar options
export const AVATAR_OPTIONS = [
  "😀", "😎", "🤓", "🥳", "😇", "🤠", "🥸", "🤩",
  "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼",
  "🦁", "🐯", "🦄", "🐸", "🐵", "🐔", "🐧", "🦉",
  "🌟", "⚡", "🔥", "💎", "🎮", "🎵", "🎨", "🚀"
];

// Random nickname generator
const ADJECTIVES = [
  "Cool", "Epic", "Super", "Mega", "Ultra", "Cosmic", "Wild", "Chill",
  "Swift", "Bold", "Bright", "Clever", "Mystic", "Silent", "Golden", "Neon"
];

const NOUNS = [
  "Tiger", "Eagle", "Phoenix", "Dragon", "Wolf", "Panda", "Fox", "Bear",
  "Ninja", "Warrior", "Knight", "Wizard", "Hunter", "Ranger", "Shadow", "Star"
];

export function generateRandomNickname(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const num = Math.floor(Math.random() * 999);
  return `${adj}${noun}${num}`;
}

// Room code generator
export function generateRoomCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
