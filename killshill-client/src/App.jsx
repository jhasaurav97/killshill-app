import { useEffect, useState } from "react";
import SignalTable from "./components/SignalTable";
import SignalForm from "./components/SignalForm";
import { getSignals } from "./services/api";

function App() {
  const [signals, setSignals] = useState([]);
  const [error, setError] = useState("");

  const fetchSignals = async () => {
    try {
      const data = await getSignals();
      setSignals(data.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch signals");
    }
  };

  useEffect(() => {
    fetchSignals();

    const interval = setInterval(() => {
      fetchSignals();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Trading Signal Tracker</h1>

        {error && (
          <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <SignalForm onSuccess={fetchSignals} />

        <SignalTable signals={signals} />
      </div>
    </div>
  );
}

export default App;