import { db } from "./firebase";
import { doc, setDoc, getDoc, updateDoc, increment } from "firebase/firestore";
import { type User, type InsertUser, getLevelFromXP, XP_PER_MESSAGE, XP_PER_MEDIA } from "@shared/schema";

export async function createUser(userId: string, userData: InsertUser): Promise<User> {
  const user: User = {
    ...userData,
    id: userId,
    createdAt: Date.now(),
  };

  await setDoc(doc(db, "users", userId), user);
  return user;
}

export async function getUser(userId: string): Promise<User | null> {
  const userDoc = await getDoc(doc(db, "users", userId));
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
}

export async function updateUser(userId: string, updates: Partial<User>): Promise<void> {
  await updateDoc(doc(db, "users", userId), updates);
}

export async function awardXP(userId: string, xpAmount: number): Promise<{ newXP: number; newLevel: number; leveledUp: boolean }> {
  const userRef = doc(db, "users", userId);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error("User not found");
  }

  const currentXP = userDoc.data().xp || 0;
  const currentLevel = getLevelFromXP(currentXP);
  const newXP = currentXP + xpAmount;
  const newLevel = getLevelFromXP(newXP);
  const leveledUp = newLevel > currentLevel;

  await updateDoc(userRef, {
    xp: increment(xpAmount),
    level: newLevel,
  });

  return { newXP, newLevel, leveledUp };
}

export async function awardMessageXP(userId: string): Promise<{ newXP: number; newLevel: number; leveledUp: boolean }> {
  return awardXP(userId, XP_PER_MESSAGE);
}

export async function awardMediaXP(userId: string): Promise<{ newXP: number; newLevel: number; leveledUp: boolean }> {
  return awardXP(userId, XP_PER_MEDIA);
}

export async function blockUser(userId: string, targetUserId: string): Promise<void> {
  const userRef = doc(db, "users", userId);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error("User not found");
  }

  const blockedUsers = userDoc.data().blockedUsers || [];
  if (!blockedUsers.includes(targetUserId)) {
    blockedUsers.push(targetUserId);
    await updateDoc(userRef, { blockedUsers });
  }
}

export async function unblockUser(userId: string, targetUserId: string): Promise<void> {
  const userRef = doc(db, "users", userId);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error("User not found");
  }

  const blockedUsers = (userDoc.data().blockedUsers || []).filter((id: string) => id !== targetUserId);
  await updateDoc(userRef, { blockedUsers });
}

export async function addStrike(userId: string): Promise<{ strikes: number; banned: boolean }> {
  const userRef = doc(db, "users", userId);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error("User not found");
  }

  const currentStrikes = userDoc.data().strikes || 0;
  const newStrikes = currentStrikes + 1;
  const banned = newStrikes >= 3;

  await updateDoc(userRef, {
    strikes: increment(1),
    banned,
  });

  return { strikes: newStrikes, banned };
}
