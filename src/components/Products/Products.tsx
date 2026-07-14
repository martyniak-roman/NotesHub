import { IShop } from "@/models/IShop"
import Product from "../Product/Product"

type ProductsProps = {
    products: IShop[]
}

const Products = ({ products }: ProductsProps) => {
  return (
    <div>
        {products.map((product) => (
            <Product key={product.id} product={product} />
        ))}
    </div>
  )
}

export default Products