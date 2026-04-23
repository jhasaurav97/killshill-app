const BASE_URL = import.meta.env.VITE_API_BASE_URL;
 
const handleResponse = async (res) => {
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

export const getSignals = async () => {
    const res = await fetch(`${BASE_URL}/signals`);
    return handleResponse(res);
};
  
export const createSignal = async (payload) => {
    const res = await fetch(`${BASE_URL}/signals`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  
    return handleResponse(res);
};