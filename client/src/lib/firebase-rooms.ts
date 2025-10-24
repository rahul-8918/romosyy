import { db } from "./firebase";
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  arrayUnion,
  arrayRemove,
  increment,
} from "firebase/firestore";
import { type Room, type InsertRoom, generateRoomCode } from "@shared/schema";

export async function createRoom(creatorId: string, roomData: Omit<InsertRoom, "code">): Promise<Room> {
  const roomId = doc(collection(db, "rooms")).id;
  const code = generateRoomCode();

  const room: Room = {
    ...roomData,
    id: roomId,
    code,
    creatorId,
    participants: [creatorId],
    messageCount: 0,
    createdAt: Date.now(),
  };

  await setDoc(doc(db, "rooms", roomId), room);
  return room;
}

export async function getRoom(roomId: string): Promise<Room | null> {
  const roomDoc = await getDoc(doc(db, "rooms", roomId));
  if (roomDoc.exists()) {
    return roomDoc.data() as Room;
  }
  return null;
}

export async function getRoomByCode(code: string): Promise<Room | null> {
  const q = query(collection(db, "rooms"), where("code", "==", code), limit(1));
  const querySnapshot = await getDocs(q);
  
  if (!querySnapshot.empty) {
    return querySnapshot.docs[0].data() as Room;
  }
  return null;
}

export async function getTrendingRooms(limitCount: number = 20): Promise<Room[]> {
  const q = query(
    collection(db, "rooms"),
    where("isPublic", "==", true),
    orderBy("messageCount", "desc"),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => doc.data() as Room);
}

export async function getRoomsByTag(tag: string, limitCount: number = 20): Promise<Room[]> {
  const q = query(
    collection(db, "rooms"),
    where("isPublic", "==", true),
    where("tags", "array-contains", tag),
    orderBy("messageCount", "desc"),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => doc.data() as Room);
}

export async function joinRoom(roomId: string, userId: string): Promise<void> {
  const roomRef = doc(db, "rooms", roomId);
  await updateDoc(roomRef, {
    participants: arrayUnion(userId),
  });
}

export async function leaveRoom(roomId: string, userId: string): Promise<void> {
  const roomRef = doc(db, "rooms", roomId);
  await updateDoc(roomRef, {
    participants: arrayRemove(userId),
  });
}

export async function incrementMessageCount(roomId: string): Promise<void> {
  const roomRef = doc(db, "rooms", roomId);
  await updateDoc(roomRef, {
    messageCount: increment(1),
  });
}
