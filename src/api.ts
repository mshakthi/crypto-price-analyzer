import axios from "axios";
import { Market, marketArraySchema } from "./types";

const BASE_URL = "https://api.coingecko.com/api/v3";

export async function fetchMarketData(symbols: string[]): Promise<Market[]> {
    const params = {
        vs_currency: "usd",
        symbols: symbols.join(","),
        order: "market_cap_desc",
        per_page: symbols.length || 10,
        page: 1,
        price_change_percentage: "24h",
    };

    const response =  await axios.get(`${BASE_URL}/coins/markets`, { params });
    //console.log("Raw API Response:", response.data);

    const validatedData = marketArraySchema.parse(response.data);

    return validatedData;
}