import { useState } from "react";
import { createSignal } from "../services/api";

const SignalForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    symbol: "",
    direction: "BUY",
    entry_price: "",
    stop_loss: "",
    target_price: "",
    entry_time: "",
    expiry_time: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createSignal(form);
      setForm({
        symbol: "",
        direction: "BUY",
        entry_price: "",
        stop_loss: "",
        target_price: "",
        entry_time: "",
        expiry_time: "",
      });
      onSuccess(); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-5 rounded-lg mb-6">
      <h2 className="text-lg font-semibold mb-4">Create Signal</h2>

      {error && (
        <div className="bg-red-500/20 text-red-400 p-2 rounded mb-3">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          name="symbol"
          placeholder="BTCUSDT"
          value={form.symbol}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        />

        <select
          name="direction"
          value={form.direction}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        >
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>

        <input
          name="entry_price"
          placeholder="Entry Price"
          value={form.entry_price}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        />

        <input
          name="stop_loss"
          placeholder="Stop Loss"
          value={form.stop_loss}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        />

        <input
          name="target_price"
          placeholder="Target Price"
          value={form.target_price}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        />

        <input
          type="datetime-local"
          name="entry_time"
          value={form.entry_time}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700"
        />

        <input
          type="datetime-local"
          name="expiry_time"
          value={form.expiry_time}
          onChange={handleChange}
          className="bg-gray-900 p-2 rounded border border-gray-700 col-span-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 p-2 rounded col-span-2"
        >
          {loading ? "Creating..." : "Create Signal"}
        </button>
      </form>
    </div>
  );
};

export default SignalForm;
