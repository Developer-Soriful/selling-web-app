import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../lib/firebase/firestore";
import { useAuth } from "./useAuth";

export const useRole = () => {
    const { user } = useAuth();
    const [role, setRole] = useState(null);

    useEffect(() => {
        if (!user) return;

        const getRole = async () => {
            const snap = await getDoc(doc(db, "users", user.uid));
            setRole(snap.data()?.role);
        };

        getRole();
    }, [user]);

    return role;
};
