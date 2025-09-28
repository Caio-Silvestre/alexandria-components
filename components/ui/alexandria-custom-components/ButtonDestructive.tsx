import { Button } from "@/components/ui/button";

const ButtonDestructive = ({ children }: { children: React.ReactNode }) => {
  return <Button variant="destructive">{children}</Button>;
};

export default ButtonDestructive;
