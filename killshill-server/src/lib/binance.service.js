import axios from "axios";

const BASE_URL = "https://api.binance.com";

const getPrice = async (symbol) => {
    try {
        const res = await axios.get(
            `${BASE_URL}/api/v3/ticker/price?symbol=${symbol}`
        );
        return parseFloat(res.data.price);
    } catch (error) {
        throw new Error(`Failed to fetch price for ${symbol}`);
    }
}

export { getPrice };