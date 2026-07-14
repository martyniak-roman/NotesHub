import Products from "@/components/Products/Products";
import { getProductsSSG } from "@/lib/shop";

export default async function SSGShopPage() {
  const { products, meta } = await getProductsSSG();

  return (
    <main>
      <h1>SSG page</h1>
      <p>Strategy: {meta.strategy}</p>
      <p>Rendered at: {meta.renderedAt}</p>
      <p>Random: {meta.randomValue}</p>
      <p>API response date: {meta.responseDate ?? "no header"}</p>
      <p>Products count: {meta.productsCount}</p>

      <Products products={products} />
    </main>
  );
}