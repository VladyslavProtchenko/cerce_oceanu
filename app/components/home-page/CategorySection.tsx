import ProductsSlider from "../productsSlider";

export default function CategorySection({ title, href }: { title: string, href: string }) {

  return (
    <section className="container flex flex-col mx-auto px-4 md:px-10 xl:px-[100px] ">
        <h2 className="rubik text-3xl font-bold mb-10">{title}</h2>
        <ProductsSlider href={href} />
    </section>
  )
}