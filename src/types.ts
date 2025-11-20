import z from "zod";


export const marketSchema = z.object({
  id: z.string(),
  name: z.string(),
  symbol: z.string(),
  current_price: z.number(),
  high_24h: z.number().nullable(),
  low_24h: z.number().nullable(),
  price_change_percentage_24h: z.number().nullable(),
  market_cap_change_percentage_24h: z.number().nullable(),
});

export const marketArraySchema = z.array(marketSchema);

export type Market = z.infer<typeof marketSchema>;