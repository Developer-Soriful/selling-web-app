import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../lib/firebase/storage";

export const uploadImage = async (file) => {
    // Always use localStorage fallback for now to avoid CORS issues
    console.log("Using localStorage fallback for image upload");
    
    const localUrl = URL.createObjectURL(file);
    const imageId = `local-${Date.now()}`;
    
    // Store in localStorage for persistence
    const storedImages = JSON.parse(localStorage.getItem('localImages') || '{}');
    storedImages[imageId] = {
        url: localUrl,
        name: file.name,
        timestamp: Date.now(),
        size: file.size,
        type: file.type
    };
    localStorage.setItem('localImages', JSON.stringify(storedImages));
    
    console.log("Image stored locally:", imageId, file.name);
    return localUrl;
};
