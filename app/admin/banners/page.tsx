"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { FiTrash2 } from "react-icons/fi";
import CreateBaner from "./components/CreateBaner";
import DeleteAlert from "../components/DeleteAlert";
import BannerCard from "./components/BannerCard";
export default function AdminPage() {
  const [isCreate, setIsCreate] = useState(false);
  const menuItems = [
    {
      id: 1,
      name: 'Марінована продукція',
      imageUrl: '/assets/images/street-1.png',
    },
    {
      id: 2,
      name: 'Банер 2',
      imageUrl: '/assets/images/street-2.png',
    },
  ]

  
  return (
    <div className='w-full flex-1 p-5 flex flex-col max-w-[1440px] mx-auto'>
      <div className='flex gap-10 text-[32px] text-black font-[700] items-center mb-6'>
      Банери <Button className='h-9' onClick={() => setIsCreate(true)}>Додати Банер</Button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3  gap-5'>
        {menuItems.map((item) => (
          <BannerCard key={item.id} item={item} />
        ))}
      </div>
      <CreateBaner isCreate={isCreate} setIsCreate={setIsCreate} />
    </div>
  );
}
