import { useState } from "react";
import Card from "../../../components/common/Card";
import Modal from "../../../components/common/Modal";

const AppCard = ({ app }) => {
    const [open, setOpen] = useState(false);

    if (!app) {
        console.log("AppCard: No app data");
        return null; // safety
    }

    console.log("AppCard rendering:", app.title, app.link);

    const handleCardClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("Card clicked for app:", app.title, "Link:", app.link);
        setOpen(true);
    };

    const handleModalClose = () => {
        console.log("Modal closed");
        setOpen(false);
    };

    return (
        <>
            <Card
                className="p-4 hover:shadow-md transition cursor-pointer"
                onClick={handleCardClick}
                style={{ pointerEvents: 'auto' }}
            >
                <div className="flex items-start gap-4">
                    <img
                        src={app.thumbnail}
                        alt={app.title}
                        className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                        <h3 className="font-semibold text-slate-900">{app.title}</h3>
                        <p className="text-sm text-slate-600 line-clamp-2">
                            {app.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {app.professionTags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                        {/* Debug button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                console.log("Debug button clicked");
                                setOpen(true);
                            }}
                            className="mt-2 px-2 py-1 bg-blue-500 text-white text-xs rounded"
                        >
                            Test Modal
                        </button>
                    </div>
                </div>
            </Card>

            <Modal open={open} onClose={handleModalClose}>
                <iframe
                    src={app.link ? (app.link.startsWith("http") ? app.link : `https://${app.link}`) : "about:blank"}
                    className="w-full h-full rounded-2xl"
                    title={`${app.title} preview`}
                />
            </Modal>
        </>
    );
};

export default AppCard;
