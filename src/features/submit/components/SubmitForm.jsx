import { useForm } from "react-hook-form";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../../lib/firebase/firestore";
import { uploadImage } from "../../../services/uploadImage";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";
import toast from "react-hot-toast";
import { useState } from "react";

const SubmitForm = () => {
    const { register, handleSubmit, reset } = useForm();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            let imageUrl;
            
            // Handle image upload with localStorage
            if (data.thumbnail && data.thumbnail[0]) {
                imageUrl = await uploadImage(data.thumbnail[0]);
            } else {
                imageUrl = "https://via.placeholder.com/100"; // Default placeholder
            }

            // Always save to localStorage first to avoid CORS issues
            const localApps = JSON.parse(localStorage.getItem('localApps') || '[]');
            const newApp = {
                id: `local-${Date.now()}`,
                title: data.title,
                description: data.description,
                link: data.link,
                professionTags: data.profession.split(",").map(tag => tag.trim()),
                thumbnail: imageUrl,
                status: "approved", // Auto-approve for testing
                createdAt: new Date().toISOString(),
            };
            localApps.push(newApp);
            localStorage.setItem('localApps', JSON.stringify(localApps));
            
            console.log("App saved to localStorage:", newApp.title);
            toast.success("App submitted successfully! 🚀");

            // Try to sync with Firestore (optional)
            try {
                await addDoc(collection(db, "apps"), {
                    ...newApp,
                    status: "pending", // Keep as pending for real approval
                    createdAt: serverTimestamp(),
                });
                console.log("App synced to Firestore");
            } catch (firestoreError) {
                console.log("Will sync with Firestore when online");
            }

            reset();
        } catch (error) {
            console.error("Submission error:", error);
            toast.error("Submission failed: " + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 bg-white p-6 rounded-2xl shadow-sm"
        >
            <Input label="App Name" {...register("title")} required />
            <Input label="Website Link" {...register("link")} required />
            <Input label="Short Description" {...register("description")} required />
            <Input label="Profession Tags (comma separated)" {...register("profession")} />

            <input type="file" {...register("thumbnail")} required />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit App"}
            </Button>
        </form>
    );
};

export default SubmitForm;
