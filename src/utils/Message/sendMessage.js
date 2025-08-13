import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import getChatId from "../genChatId";


export async function sendMessage(senderId, receiverId, text) {
  const chatId = getChatId(senderId, receiverId);
  const messagesRef = collection(db, "chats", chatId, "messages");

  await addDoc(messagesRef, {
    senderId,
    text,
    timestamp: serverTimestamp()
  });
}
