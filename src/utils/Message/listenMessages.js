import { db } from "../../firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import getChatId from "../genChatId";

export function listenToMessages(user1Id, user2Id, callback) {
  const chatId = getChatId(user1Id, user2Id);
  const messagesRef = collection(db, "chats", chatId, "messages");
  const q = query(messagesRef, orderBy("timestamp", "asc"));

  return onSnapshot(q, (snapshot) => {
    const msgs = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log("Messages:", msgs);
    callback(msgs);
  });
}
