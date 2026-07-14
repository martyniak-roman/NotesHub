import Products from "@/components/Products/Products";
import { getProductsSSR } from "@/lib/shop";

export default async function SSRShopPage() {
  const { products, meta } = await getProductsSSR();

  return (
    <main>
      <h1>SSR page</h1>
      <p>Strategy: {meta.strategy}</p>
      <p>Rendered at: {meta.renderedAt}</p>
      <p>Random: {meta.randomValue}</p>
      <p>API response date: {meta.responseDate ?? "no header"}</p>
      <p>Products count: {meta.productsCount}</p>

      <Products products={products} />
    </main>
  );
}