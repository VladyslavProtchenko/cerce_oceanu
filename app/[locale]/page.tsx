'use client';
import SliderSection from "../components/home-page/SliderSection";
import CategorySection from "../components/home-page/CategorySection";
import { useTranslations } from "next-intl";
export default function Home() {
  const t = useTranslations();
  return (
    <>
      <div className="px-4 pt-[140px] md:pt-[160px] lg:pt-0 lg:px-0 mb-[50px] lg:mb-[100px]">
        <SliderSection />
      </div>
      <div className='flex flex-col  pb-[120px] gap-[60px]'>
        <CategorySection title={t('header.chilled')} href="/catalogue?filter=chilled" />
        <CategorySection title={t('header.frozen')} href="/catalogue?filter=frozen" />
        <CategorySection title={t('header.ready')} href="/catalogue?filter=ready" />
        <CategorySection title={t('header.marinated')} href="/catalogue?filter=marinated" />
        <CategorySection title={t('header.snacks')} href="/catalogue?filter=snacks" />
      </div>
    </> 
  );
}

