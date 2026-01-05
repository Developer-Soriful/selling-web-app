import { motion, AnimatePresence } from "framer-motion";

const Modal = ({ open, onClose, children }) => {
    return (
        <AnimatePresence>
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 flex items-center justify-center z-1000"
                    onClick={onClose} // clicking overlay closes modal
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                        className="bg-white dark:bg-slate-800 w-[90%] h-[80%] rounded-2xl p-2 relative shadow-lg"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-2 right-2 text-lg font-bold hover:text-red-500 z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center"
                        >
                            ✕
                        </button>
                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
