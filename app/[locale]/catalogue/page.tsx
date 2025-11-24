"use client";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import ProductCard from "../../components/ProductCard";
import SearchInput from "@/components/SearchInput";
import CustomSelect from "@/components/CustomSelect";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  isNew?: boolean;
};

export default function Catalogue() {
  const searchParams = useSearchParams();
  const filter = searchParams.get('filter');
  const t = useTranslations();
  const header = filter ? t(`header.${filter}`) : t(`catalogue.assortment`);
  const [inStock, setInStock] = useState(false);
  const [popularProducts, setPopularProducts] = useState(false);
  const [search, setSearch] = useState('');
  return (
    <div className="pt-[140px] md:pt-[160px] px-4 md:px-10 xl:px-[100px] container pb-[130px]">

      <div className='flex flex-col md:flex-row items-center justify-between gap-5 mb-10 md:gap-10'>
        <div className="flex items-center gap-5 flex-1 w-full md:w-auto">
          <h1 className="hidden lg:block header flex-shrink-0">{header}</h1>
          <SearchInput search={search} setSearch={setSearch} />
        </div>
        <div className="flex items-center gap-5 w-full md:w-auto">
          <CustomSelect 
            className="w-full md:w-auto"
            options={[{ label: t('catalogue.in-stock'), value: 'in-stock' }, { label: t('catalogue.popular-products'), value: 'popular-products' }]} 
            placeholder={t('catalogue.in-stock')} 
            value={inStock ? 'in-stock' : 'popular-products'} 
            onChange={(value) => setInStock(value === 'in-stock')} 
          />
          <CustomSelect 
            className="w-full md:w-auto"
            options={[{ label: t('catalogue.in-stock'), value: 'in-stock' }, { label: t('catalogue.popular-products'), value: 'popular-products' }]} 
            placeholder={t('catalogue.popular-products')} 
            value={popularProducts ? 'popular-products' : 'in-stock'} 
            onChange={(value) => setPopularProducts(value === 'popular-products')} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} selectProduct={() => {}} />
        ))}
      </div>


    </div>
  );
}

const products: Product[] = [
  {
    id: 1,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 2,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 3,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-3.png',
    isNew: true,
  },
  {
    id: 4,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 5,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 1,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 2,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 3,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-3.png',
    isNew: true,
  },
  {
    id: 4,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 5,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 1,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 2,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 3,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-3.png',
    isNew: true,
  },
  {
    id: 4,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 5,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 1,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 2,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
  {
    id: 3,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-3.png',
    isNew: true,
  },
  {
    id: 4,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-1.png',
    isNew: true,
  },
  {
    id: 5,
    name: 'Назва',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...',
    price: 515,
    weight: '290 г',
    image: '/assets/images/street-2.png',
    isNew: true,
  },
];      