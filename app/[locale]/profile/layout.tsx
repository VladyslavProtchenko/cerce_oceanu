import ProfileMenu from "./components/ProfileMenu";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-[140px] md:pt-[190px] px-4 md:px-10 xl:px-[100px] container pb-[130px]">
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-x-0 md:gap-x-6'>
        <div className='col-span-1'> 
          <ProfileMenu />
        </div>
        <div className='lg:col-span-2 col-span-1'>
          {children}
        </div>
      </div>
    </div>
  );
}