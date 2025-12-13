"use client";
import ProductCard from '@/app/components/ProductCard'
import { Product } from '@/types/types'
import { useCatalogueStore } from '@/store/useCatalogue';

export default function ProductsList({products}: {products: Product[]}) {
  const { filter, search } = useCatalogueStore();
  
  let filteredProducts: Product[] = [];

  if (filter === 'popular') {
    filteredProducts = products.sort((a, b) => b.rating - a.rating);
  } else if (filter === 'cheap') {
    filteredProducts = products.sort((a, b) => a.price - b.price);
  }

  console.log(search)
  if(search) {
    filteredProducts = filteredProducts.filter((product) => 
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}