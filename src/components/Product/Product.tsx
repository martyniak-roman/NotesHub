import { IShop } from "@/models/IShop"
import Image from "next/image"

type ProductProps = {
    product: IShop
}

const Product = ({product}:ProductProps) => {
  return (
    <div>
        <Image
        src={product.image}
        alt={product.title}
        width={150}
        height={150}
      />
        <p>{product.title}</p>
        <p>{product.description}</p>
        <p>{product.price}</p>
    </div>
  )
}

export default Product