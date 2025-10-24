import { storage } from "./firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

export async function uploadImage(file: File, roomId: string): Promise<string> {
  const timestamp = Date.now();
  const fileName = `${timestamp}_${file.name}`;
  const storageRef = ref(storage, `rooms/${roomId}/images/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function uploadVideo(file: File, roomId: string): Promise<string> {
  const timestamp = Date.now();
  const fileName = `${timestamp}_${file.name}`;
  const storageRef = ref(storage, `rooms/${roomId}/videos/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function uploadVoiceNote(audioBlob: Blob, roomId: string): Promise<string> {
  const timestamp = Date.now();
  const fileName = `voice_${timestamp}.webm`;
  const storageRef = ref(storage, `rooms/${roomId}/voice/${fileName}`);
  
  await uploadBytes(storageRef, audioBlob);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function uploadFile(file: File, roomId: string): Promise<string> {
  const timestamp = Date.now();
  const fileName = `${timestamp}_${file.name}`;
  const storageRef = ref(storage, `rooms/${roomId}/files/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function deleteMedia(mediaUrl: string): Promise<void> {
  try {
    const storageRef = ref(storage, mediaUrl);
    await deleteObject(storageRef);
  } catch (error) {
    console.error("Error deleting media:", error);
  }
}
