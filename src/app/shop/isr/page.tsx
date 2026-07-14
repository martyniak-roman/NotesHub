import Products from "@/components/Products/Products";
import { getProductsISR } from "@/lib/shop";

export default async function ISRShopPage() {
  const { products, meta } = await getProductsISR();

  return (
    <main>
      <h1>ISR page</h1>
      <p>Strategy: {meta.strategy}</p>
      <p>Rendered at: {meta.renderedAt}</p>
      <p>Random: {meta.randomValue}</p>
      <p>API response date: {meta.responseDate ?? "no header"}</p>
      <p>Products count: {meta.productsCount}</p>

      <Products products={products} />
    </main>
  );
}