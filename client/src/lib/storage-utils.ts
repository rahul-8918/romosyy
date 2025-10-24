// Local storage keys
export const STORAGE_KEYS = {
  AGE_VERIFIED: "roomsyy_age_verified",
  USER_ID: "roomsyy_user_id",
  FIREBASE_UID: "roomsyy_firebase_uid",
} as const;

// Age verification
export function isAgeVerified(): boolean {
  return localStorage.getItem(STORAGE_KEYS.AGE_VERIFIED) === "true";
}

export function setAgeVerified(verified: boolean): void {
  localStorage.setItem(STORAGE_KEYS.AGE_VERIFIED, verified.toString());
}

// User ID persistence
export function getUserId(): string | null {
  return localStorage.getItem(STORAGE_KEYS.USER_ID);
}

export function setUserId(userId: string): void {
  localStorage.setItem(STORAGE_KEYS.USER_ID, userId);
}

// Firebase UID
export function getFirebaseUID(): string | null {
  return localStorage.getItem(STORAGE_KEYS.FIREBASE_UID);
}

export function setFirebaseUID(uid: string): void {
  localStorage.setItem(STORAGE_KEYS.FIREBASE_UID, uid);
}

export function clearUserData(): void {
  localStorage.removeItem(STORAGE_KEYS.USER_ID);
  localStorage.removeItem(STORAGE_KEYS.FIREBASE_UID);
}
