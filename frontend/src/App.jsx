
import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
    const [authData, setAuthData] = useState(null);

    const handleLoginSuccess = (data) => {
        setAuthData({
            token: data.token,
            user: data.user
        });
    };

    const handleLogout = () => {
        setAuthData(null);
    };

    return (
        <div className="app-container">
            {!authData ? (
                <Login onLoginSuccess={handleLoginSuccess} />
            ) : (
                <Dashboard
                    token={authData.token}
                    user={authData.user}
                    onLogout={handleLogout}
                />
            )}
        </div>
    );
}

export default App;
