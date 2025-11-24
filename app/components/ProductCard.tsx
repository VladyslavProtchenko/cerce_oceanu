import { PiHeart, PiHeartFill } from "react-icons/pi";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { FaPlus } from "react-icons/fa6";
import { useState } from "react";
type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  isNew?: boolean;
};


export default function ProductCard({ product, selectProduct }: { product: Product, selectProduct: (product: Product) => void }) {
  const [like, setLike] = useState(false);
  const [add, setAdd] = useState(false);
  const [count, setCount] = useState(1);
  const t = useTranslations();

  const handleRemove = () => {
    if(count > 1)setCount(count - 1);
    else setAdd(false);
  }
  return (
    <div className="bg-white rounded-[20px]  p-2.5  transition-all duration-300 hover:scale-101">
      <div className='relative w-full h-[215px] mb-5'>
        <div className="absolute top-2.5 left-2.5 rounded-md px-2.5 py-2 bg-blue text-white text-xs inter">Новинка</div>
        <div 
          className='absolute top-2.5 right-2.5 size-8 flex items-center justify-center bg-white/90 rounded-md cursor-pointer hover:bg-white'
          onClick={() => setLike(!like)}
        >
          {like ? <PiHeartFill size={16} className={`text-orange`} /> : <PiHeart size={16} className={`text-orange`} />}
        </div>
        <Image
            src={product.image}
            alt={product.name}
            width={275}
            height={215}
            className="object-cover rounded-2xl w-full h-[215px] "
          />
      </div>
      <div className='flex flex-col px-2'>
        <div className='flex items-center justify-between mb-2'>
          <h3 className="rubik text-2xl font-semibold">{product.name}</h3>
          <span className="text-blue font-bold text-lg inter ">{product.weight}</span>
        </div>
        <p className="text-gray text-sm inter mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim...
        </p>
        <div className='flex items-center justify-between'>
          <div className="inter text-[28px] font-bold">
            {product.price.toFixed(2)} 
            <span className="text-sm text-gray">{t('currency')}</span>
          </div>
         
          {add  
            ? <div className='flex gap-1 items-center inter text-[28px] font-bold h-[48px]'>
                <Button size="icon" className='text-2xl flex items-center justify-center' onClick={handleRemove}>-</Button>
                <span className="w-8 text-center">{count}</span>
                <Button size="icon" className='text-2xl flex items-center justify-center' onClick={() => setCount(count + 1)}>+</Button>
              </div>
            :<Button className="bg-orange hover:bg-orange/90 !px-6 h-[48px]" onClick={() => setAdd(true)}>
              <FaPlus className="text-white  size-[28px]" />
            </Button> 
          }
        </div>
      </div>


  </div>
  )
}