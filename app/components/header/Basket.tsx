import { Button } from "@/components/ui/button";
import { CiHeart } from "react-icons/ci";
import { BsPerson } from "react-icons/bs";
import { useI18n } from "@/lib/i18n";
import { TbBasket } from "react-icons/tb";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Basket() {
  const { t } = useI18n();
  const pathname = usePathname();
  const buttons = [
    {
      icon: <CiHeart size={20} />,
      href: '/favorites',
    },
    {
      icon: <BsPerson size={20} />,
      href: '/profile',
    },
    {
      icon: <TbBasket  size={20} />,
      label: t('header.basket'),
      href: '/basket',
    },
  ]
  return (
    <div className="flex items-center gap-2">
      {buttons.map((button, index) => (
        <Link href={button.href} key={index}>         
          <Button 
            key={index}
            className={cn(
              pathname === button.href && ' text-orange border-orange',
              "flex items-center gap-2 shadow-none rounded-2xl", 
              index === 2 && "hidden lg:flex"
            )} 
            variant="outline" 
            size={index !== 2 ? "icon-lg" : "lg"}
          >
            {button.icon}
            {button.label && <span className="rubik text-sm font-light">{button.label}</span>}
          </Button>
        </Link>
      ))}
    </div>
  );  
}
