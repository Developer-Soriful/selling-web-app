import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase/firebase.config";

// Dummy data for offline/testing
const dummyApps = [
  {
    id: "1",
    title: "Notion",
    description: "All-in-one productivity workspace",
    thumbnail: "https://via.placeholder.com/100",
    professionTags: ["Developer", "Productivity"],
    link: "https://notion.so"
  },
  {
    id: "2", 
    title: "Figma",
    description: "Collaborative interface design tool",
    thumbnail: "https://via.placeholder.com/100",
    professionTags: ["Designer", "Productivity"],
    link: "https://figma.com"
  },
  {
    id: "3",
    title: "Todoist",
    description: "Task management app",
    thumbnail: "https://via.placeholder.com/100",
    professionTags: ["Productivity", "Student"],
    link: "https://todoist.com"
  }
];

export const getApps = async () => {
  try {
    // Always get localStorage apps first
    const localApps = JSON.parse(localStorage.getItem('localApps') || '[]');
    
    // Try to get Firestore apps
    try {
      const q = query(collection(db, "apps"), where("status", "==", "approved"));
      const snapshot = await getDocs(q);
      const firestoreApps = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      
      // Merge local and Firestore apps, prioritize local
      const allApps = [...localApps, ...firestoreApps];
      
      if (localApps.length > 0) {
        console.log("Showing local apps:", localApps.length, "+ Firestore apps:", firestoreApps.length);
      } else {
        console.log("Showing Firestore apps:", firestoreApps.length);
      }
      
      // If no apps at all, return dummy data
      if (allApps.length === 0) {
        console.log("No apps found, using dummy data");
        return dummyApps;
      }
      
      return allApps;
    } catch (firestoreError) {
      console.log("Firestore unavailable, using local apps:", localApps.length);
      
      if (localApps.length > 0) {
        return [...dummyApps, ...localApps];
      }
      
      // Return dummy data if no local apps
      return dummyApps;
    }
  } catch (error) {
    console.error("Complete error, using dummy data:", error);
    return dummyApps;
  }
};
