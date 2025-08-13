    import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export function listenToAllUsers(callback) {
  const q = collection(db, "users");

  return onSnapshot(q, (snapshot) => {
    const users = snapshot.docs.map(doc => doc.data());
    console.log("Users:", users);
    callback(users);
  });
}
