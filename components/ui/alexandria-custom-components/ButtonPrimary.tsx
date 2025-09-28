import { Button } from "@/components/ui/button";

const ButtonPrimary = ({ children }: { children: React.ReactNode }) => {
  return <Button variant="default">{children}</Button>;
};

export default ButtonPrimary;
