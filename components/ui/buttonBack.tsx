'use client';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from './button';
import { FaAngleLeft } from "react-icons/fa6";

export default function ButtonBack({ href, label }: { href: string, label: string }) {
  const t = useTranslations();

  return (
    <Link href={href} className='flex items-center gap-2 text-orange border-orange h-[52px] px-6 hover:bg-orange hover:text-white'>
      <Button variant="outline" className='flex items-center gap-2 text-orange border-orange h-[52px] px-6 hover:bg-orange hover:text-white'>
        <FaAngleLeft className='size-5' />{t('back')}
      </Button>
    </Link>
  );
}