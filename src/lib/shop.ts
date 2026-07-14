import { IShop } from "@/models/IShop";

export const BASE_URL = 'https://fakestoreapi.com/products';

export type ShopDebugData = {
  products: IShop[];
  meta: {
    strategy: "SSR" | "SSG" | "ISR";
    renderedAt: string;
    randomValue: number;
    responseDate: string | null;
    productsCount: number;
  };
};

export async function getProductsSSR(): Promise<ShopDebugData> {
  const res = await fetch(BASE_URL, { cache: "no-store" });

  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

  const products: IShop[] = await res.json();

  return {
    products,
    meta: {
      strategy: "SSR",
      renderedAt: new Date().toISOString(),
      randomValue: Math.random(),
      responseDate: res.headers.get("date"),
      productsCount: products.length,
    },
  };
}

export async function getProductsSSG(): Promise<ShopDebugData> {
  const res = await fetch(BASE_URL, { cache: "force-cache" });

  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

  const products: IShop[] = await res.json();

  return {
    products,
    meta: {
      strategy: "SSG",
      renderedAt: new Date().toISOString(),
      randomValue: Math.random(),
      responseDate: res.headers.get("date"),
      productsCount: products.length,
    },
  };
}

export async function getProductsISR(): Promise<ShopDebugData> {
  const res = await fetch(BASE_URL, {
    next: { revalidate: 10 },
  });

  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

  const products: IShop[] = await res.json();

  return {
    products,
    meta: {
      strategy: "ISR",
      renderedAt: new Date().toISOString(),
      randomValue: Math.random(),
      responseDate: res.headers.get("date"),
      productsCount: products.length,
    },
  };
}