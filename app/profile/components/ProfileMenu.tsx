"use client";
import { FiEdit } from "react-icons/fi";
import { LiaHistorySolid } from "react-icons/lia";
import { PiMapPinThin } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";
import { IoIosLogOut } from "react-icons/io";

import { useI18n } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ProfileMenu() {
  const { t } = useI18n();
  const pathname = usePathname();
  const name = 'John Week';
  const phone = '+48 884 826 064';

  const menuItems = [
    {
      label: t('profile.history'),
      href: '/profile/history',
      icon: <LiaHistorySolid size={20}  />
    },
    {
      label: t('profile.addresses'),
      href: '/profile/address',
      icon: <PiMapPinThin size={20}  />
    },
    {
      label: t('profile.likes'),
      href: '/profile/favorites',
      icon: <CiHeart size={20} />
    },


  ]
  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col">
      <div className="mb-3">
        <div className="flex items-center justify-between rubik text-lg font-semibold mb-3">
          {name}
          <Link href="/profile/edit">
            <FiEdit size={20}  className='text-gray'/>
          </Link>
        </div>
        <div>
          {phone}
        </div>
      </div>
      <div className="flex flex-col">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.label}>
              <div className={cn(
                "flex items-center gap-2 rubik text-sm font-medium  py-2.5 px-5 rounded",
                isActive ? "text-orange bg-background" : "text-gray "
              )}>
                <div className='size-9 bg-white flex items-center justify-center rounded'>{item.icon}</div>
                {item.label}
              </div>
            </Link>
          );
        })}
        <div className="flex items-center gap-2 rubik text-sm font-medium  py-2.5 px-5 rounded text-gray cursor-pointer" onClick={() => {
        }}>
          <div className='size-9 bg-white flex items-center justify-center rounded'><IoIosLogOut size={20} /></div>
          {t('profile.logout')}
        </div>

      </div>
    </div>
  );
}