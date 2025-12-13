"use client";
import Image from "next/image";
import { IoIosLogOut } from "react-icons/io";
export default function Header() {

  return (
      <header className="flex  bg-white p-2.5 shadow px-8">
        <Image 
          src="/assets/images/logo.svg" 
          alt="Cerce Oceanu" 
          width={50} 
          height={40} 
          className='mr-auto'
        />
        <div className='flex gap-4 items-center'>
          <Image 
            src="/assets/images/avatar.svg" 
            alt="Cerce Oceanu" 
            width={50} 
            height={40} 
          />
          <div>
            <p className='Rubik text-sm font-[700] mb-1'>John Doe</p>
            <p className='text-gray text-sm'>Admin</p>
          </div>
        </div>
        <div className='flex items-center gap-3 ml-10'>
          <IoIosLogOut size={24} />
          Вийти
        </div>
            
       
      </header>
  );
}
