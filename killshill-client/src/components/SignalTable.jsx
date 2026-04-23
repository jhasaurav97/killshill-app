import React from "react";

const getStatusColor = (status) => {
  switch (status) {
    case "TARGET_HIT":
      return "text-green-400";
    case "STOPLOSS_HIT":
      return "text-red-400";
    case "EXPIRED":
      return "text-yellow-400";
    default:
      return "text-gray-300";
  }
};

const getTimeRemaining = (expiry) => {
  const now = new Date();
  const exp = new Date(expiry);

  const diff = exp - now;

  if (diff <= 0) return "Expired";

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }

  return `${minutes}m`;
};

const SignalTable = ({ signals }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Signals</h2>

      <table className="w-full text-sm text-left">
        <thead className="text-gray-400 border-b border-gray-700">
          <tr>
            <th className="py-2">Symbol</th>
            <th>Direction</th>
            <th>Entry</th>
            <th>Target</th>
            <th>Stop Loss</th>
            <th>Current</th>
            <th>Status</th>
            <th>ROI %</th>
            <th>Time Left</th>
          </tr>
        </thead>

        <tbody>
          {signals.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center py-4 text-gray-500">
                No signals found
              </td>
            </tr>
          ) : (
            signals.map((s) => (
              <tr
                key={s.id}
                className="border-b border-gray-700 hover:bg-gray-700/40"
              >
                <td className="py-2">{s.symbol}</td>
                <td>{s.direction}</td>
                <td>{s.entry_price}</td>
                <td>{s.target_price}</td>
                <td>{s.stop_loss}</td>

                <td>
                  {s.current_price !== null && s.current_price !== undefined
                    ? s.current_price
                    : "-"}
                </td>

                <td className={getStatusColor(s.status)}>{s.status}</td>

                <td>
                  {s.realized_roi !== null && s.realized_roi !== undefined
                    ? `${s.realized_roi}%`
                    : "-"}
                </td>
                <td className="text-gray-400">
                  {getTimeRemaining(s.expiry_time)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SignalTable;