import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BsPerson } from "react-icons/bs";
import { useStatesStore } from "@/store/useStatesStore";

export default function ProfileButton() {
  const { isLoginOpen, setIsLoginOpen } = useStatesStore();
  return (
    <Button 
      className={cn(
        isLoginOpen && ' text-orange border-orange',
        "flex items-center gap-2 shadow-none rounded-2xl ", 
        
      )} 
      onClick={() => setIsLoginOpen(!isLoginOpen)}
      variant="outline" 
      size="icon-lg"
    >
      <BsPerson size={20} />
    </Button>
  )
}