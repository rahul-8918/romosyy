import { db } from "./firebase";
import {
  collection,
  doc,
  setDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  Timestamp,
} from "firebase/firestore";
import { type Message, type InsertMessage } from "@shared/schema";

export async function sendMessage(messageData: InsertMessage): Promise<Message> {
  const messageId = doc(collection(db, "messages")).id;

  const message: Message = {
    ...messageData,
    id: messageId,
    flagged: false,
    createdAt: Date.now(),
  };

  await setDoc(doc(db, "messages", messageId), message);
  return message;
}

export function subscribeToRoomMessages(
  roomId: string,
  onMessagesUpdate: (messages: Message[]) => void,
  limitCount: number = 50
) {
  const q = query(
    collection(db, "messages"),
    where("roomId", "==", roomId),
    orderBy("createdAt", "asc"),
    limit(limitCount)
  );

  return onSnapshot(q, (querySnapshot) => {
    const messages: Message[] = [];
    querySnapshot.forEach((doc) => {
      messages.push(doc.data() as Message);
    });
    onMessagesUpdate(messages);
  });
}

export async function deleteMessage(messageId: string): Promise<void> {
  // Instead of deleting, we could flag it or replace with [deleted]
  const messageRef = doc(db, "messages", messageId);
  await setDoc(messageRef, { text: "[Message deleted]" }, { merge: true });
}

export async function flagMessage(messageId: string): Promise<void> {
  const messageRef = doc(db, "messages", messageId);
  await setDoc(messageRef, { flagged: true }, { merge: true });
}
