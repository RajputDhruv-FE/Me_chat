import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase"; // your Firestore config

async function addUser(user) {
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    name: user.displayName,
    email: user.email,
    photoURL: user.photoURL
  });
}
export { addUser };