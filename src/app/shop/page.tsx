import Link from "next/link";

export default function ShopPage() {
  return (
    <>
    <Link className="mr-2" href={'/shop/isr'}>ISR</Link>
    <Link className="mr-2" href={'/shop/ssg'}>SSG</Link>
    <Link href={'/shop/ssr'}>SSR</Link>
    </>
  );
}
