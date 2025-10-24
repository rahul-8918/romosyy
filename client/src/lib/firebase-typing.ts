import { db } from "./firebase";
import { collection, doc, setDoc, query, where, onSnapshot, deleteDoc } from "firebase/firestore";
import { type TypingIndicator } from "@shared/schema";

const TYPING_TIMEOUT = 3000; // 3 seconds

export async function setTyping(roomId: string, userId: string, nickname: string): Promise<void> {
  const typingId = `${roomId}_${userId}`;
  const typingIndicator: TypingIndicator = {
    roomId,
    userId,
    nickname,
    timestamp: Date.now(),
  };

  await setDoc(doc(db, "typing", typingId), typingIndicator);

  // Auto-remove after timeout
  setTimeout(async () => {
    try {
      await deleteDoc(doc(db, "typing", typingId));
    } catch (error) {
      // Ignore errors if already deleted
    }
  }, TYPING_TIMEOUT);
}

export function subscribeToTypingIndicators(
  roomId: string,
  currentUserId: string,
  onTypingUpdate: (typingUsers: TypingIndicator[]) => void
) {
  const q = query(
    collection(db, "typing"),
    where("roomId", "==", roomId)
  );

  return onSnapshot(q, (querySnapshot) => {
    const now = Date.now();
    const typingUsers: TypingIndicator[] = [];
    
    querySnapshot.forEach((doc) => {
      const indicator = doc.data() as TypingIndicator;
      // Only include if not current user and not expired
      if (indicator.userId !== currentUserId && now - indicator.timestamp < TYPING_TIMEOUT) {
        typingUsers.push(indicator);
      }
    });
    
    onTypingUpdate(typingUsers);
  });
}
