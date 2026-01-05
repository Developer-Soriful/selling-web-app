import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../../../lib/firebase/firestore";

export const getPendingApps = async () => {
  const snapshot = await getDocs(collection(db, "apps"));
  return snapshot.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .filter((app) => app.status === "pending");
};

export const approveApp = async (id) => {
  await updateDoc(doc(db, "apps", id), {
    status: "approved",
  });
};
