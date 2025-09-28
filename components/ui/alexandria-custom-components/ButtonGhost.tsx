import { Button } from "@/components/ui/button";

const ButtonGhost = ({ children }: { children: React.ReactNode }) => {
  return <Button variant="ghost">{children}</Button>;
};

export default ButtonGhost;
