import { Market } from "./types";

export function summarizeMarketData(markets: Market[]): void {
    if(markets.length === 0) {
        console.log("No market data available to summarize.");
        return;
    }

    console.log("Market Summary:");

    markets.forEach((market) => {
        console.log(`- ${market.name} (${market.symbol.toUpperCase()}):`);
        console.log(`  Current Price: $${market.current_price.toLocaleString()}`);
        console.log(`  24h High: $${market.high_24h !== null ? market.high_24h.toLocaleString() : "N/A"}`);
        console.log(`  24h Low: $${market.low_24h !== null ? market.low_24h.toLocaleString() : "N/A"}`);
        const price_change_percentage = market.price_change_percentage_24h;
        console.log(`  24h Change: ${price_change_percentage !== null ? price_change_percentage.toFixed(2) + "%" : "N/A"}`);    
    });

    const changeInLast24h = markets.filter(market => market.price_change_percentage_24h !== null);
    if (changeInLast24h.length > 0) {
        // Use nullish coalescing to guard against unexpected null/undefined values
        // and explicit infinities so comparisons remain valid.
        const highestGainer = changeInLast24h.reduce((prev, current) => {
            const prevChange = prev.price_change_percentage_24h ?? -Infinity;
            const currChange = current.price_change_percentage_24h ?? -Infinity;
            return prevChange > currChange ? prev : current;
        });

        const highestLoser = changeInLast24h.reduce((prev, current) => {
            const prevChange = prev.price_change_percentage_24h ?? Infinity;
            const currChange = current.price_change_percentage_24h ?? Infinity;
            return prevChange < currChange ? prev : current;
        });
    
        console.log("\nTop Gainer in last 24h:");
        console.log(`- ${highestGainer.name} (${highestGainer.symbol.toUpperCase()}): ${highestGainer.price_change_percentage_24h!.toFixed(2)}%`);
    
        console.log("\nTop Loser in last 24h:");
        console.log(`- ${highestLoser.name} (${highestLoser.symbol.toUpperCase()}): ${highestLoser.price_change_percentage_24h!.toFixed(2)}%`);
    } else {
        console.log("\nNo price change data available for the provided markets.");
    }
}