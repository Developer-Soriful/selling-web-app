import { motion } from "framer-motion";
import AppCard from "./AppCard";

const AppGrid = ({ apps }) => {
    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((app, index) => (
                <motion.div
                    key={app.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                    <AppCard app={app} />
                </motion.div>
            ))}
        </div>
    );
};

export default AppGrid;
