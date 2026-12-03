import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import MaintenanceDashboard from "./Maintenance Dashboard/MaintenanceDashboard";

export default function App() {
    return (
        <div className="app-layout">
            <Header />
            <main className="app-content">
                <MaintenanceDashboard />
            </main>
            <Footer />
        </div>
    );
}