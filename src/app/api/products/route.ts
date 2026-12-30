import { products } from "@/lib/products";

export const revalidate = 3600;

export async function GET() {
  return Response.json(products, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
