import { ca } from "zod/locales";
import { fetchMarketData } from "./api";
import { summarizeMarketData } from "./analyzer";

async function main() {


const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`No arguments provided. Using Default symbols: ["bitcoin", "ethereum", "solana"]`);
  }
  
  const symbols = args.length > 0 ? args : ["btc", "eth", "sol"];
  console.log(`Analyzing prices for symbols: ${symbols.join(", ")}`);    
  try {
    const  markets = await fetchMarketData(symbols);
    summarizeMarketData(markets);
  } catch (error) {
    console.error("Error fetching market data:", error);
  }

}

main();