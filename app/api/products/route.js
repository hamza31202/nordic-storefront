import { NextResponse } from "next/server";
import { filterProducts, products } from "@/lib/products";

/**
 * GET /api/products?category=Kitchen&search=mug&sort=price-asc
 * Returns the filtered catalogue as JSON.
 */
export function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "All";
  const search = searchParams.get("search") ?? "";
  const sort = searchParams.get("sort") ?? "featured";
  const result = filterProducts(products, { category, search, sort });
  return NextResponse.json({ count: result.length, products: result });
}
