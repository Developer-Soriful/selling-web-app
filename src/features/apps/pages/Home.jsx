import { useState, useEffect } from "react";
import { useAuth } from "../../../app/providers/AuthProvider";
import AppGrid from "../components/AppGrid";
import FilterBar from "../components/FilterBar";
import { useDebounce } from "../../../app/router/useDebounce";
import SearchBar from "../components/SearchBar";
import { getApps } from "../services/apps.service";
import Layout from "../../../components/layout/Layout";

const professions = ["All", "Developer", "Designer", "Student", "Marketing"];

const Home = () => {
    const { user } = useAuth();
    const [activeProfession, setActiveProfession] = useState("All");
    const [search, setSearch] = useState("");
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const debouncedSearch = useDebounce(search, 300);

    // Fetch apps from Firebase
    useEffect(() => {
        let isMounted = true;
        
        const fetchApps = async () => {
            try {
                const appsData = await getApps();
                if (isMounted) {
                    setApps(appsData);
                }
            } catch (error) {
                console.error("Error fetching apps:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchApps();

        return () => {
            isMounted = false;
        };
    }, []);

    // Filtered apps based on profession and search
    const filteredApps = apps.filter((app) => {
        const matchesProfession =
            activeProfession === "All" ||
            app?.professionTags.includes(activeProfession);

        const matchesSearch = app.title
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase());

        return matchesProfession && matchesSearch;
    });

    if (loading) {
        return (
            <Layout>
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex justify-center items-center h-32">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
                            <p className="text-sm text-gray-600">Loading apps...</p>
                        </div>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className="max-w-7xl mx-auto px-4 py-8 space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Discover Apps</h2>
                    {user && (
                        <div className="text-sm text-gray-600">
                            Welcome back, {user.displayName}!
                        </div>
                    )}
                </div>

                {/* Search Bar */}
                <SearchBar value={search} onChange={setSearch} />

                {/* Profession Filter */}
                <FilterBar
                    active={activeProfession}
                    onChange={(prof) => setActiveProfession(prof)}
                    options={professions}
                />

                {/* App Grid */}
                <AppGrid apps={filteredApps} />
            </section>
        </Layout>
    );
};

export default Home;
