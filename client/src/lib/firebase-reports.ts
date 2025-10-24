import { db } from "./firebase";
import { collection, doc, setDoc } from "firebase/firestore";
import { type Report } from "@shared/schema";
import { addStrike } from "./firebase-users";

export async function reportUser(
  reporterId: string,
  reportedUserId: string,
  roomId: string,
  reason: string,
  messageId?: string
): Promise<void> {
  const reportId = doc(collection(db, "reports")).id;

  const report: Report = {
    id: reportId,
    reporterId,
    reportedUserId,
    roomId,
    messageId,
    reason,
    createdAt: Date.now(),
  };

  await setDoc(doc(db, "reports", reportId), report);

  // Auto-increment strikes for now (in production, this would be reviewed by moderators)
  const { strikes, banned } = await addStrike(reportedUserId);
  
  if (banned) {
    console.log(`User ${reportedUserId} has been banned after ${strikes} strikes`);
  }
}
