import { useEffect, useState } from "react";
import { approveApp, getPendingApps } from "../services/admin.service";
import Button from "../../../components/common/Button";
import Layout from "../../../components/layout/Layout";

const AdminDashboard = () => {
    const [apps, setApps] = useState([]);

    useEffect(() => {
        getPendingApps().then(setApps);
    }, []);

    const handleApprove = async (appId) => {
        await approveApp(appId);
        // Refresh the list
        const updatedApps = await getPendingApps();
        setApps(updatedApps);
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4 py-10">
                <h2 className="text-2xl font-bold mb-6">Pending Submissions</h2>

                <div className="space-y-4">
                    {apps.map((app) => (
                        <div
                            key={app.id}
                            className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm"
                        >
                            <div>
                                <h3 className="font-semibold">{app.title}</h3>
                                <p className="text-sm text-slate-600">{app.description}</p>
                            </div>

                            <Button
                                size="sm"
                                onClick={() => handleApprove(app.id)}
                            >
                                Approve
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default AdminDashboard;
