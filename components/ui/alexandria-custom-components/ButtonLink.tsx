import { Button } from "@/components/ui/button";

const ButtonLink = ({ children }: { children: React.ReactNode }) => {
  return <Button variant="link">{children}</Button>;
};

export default ButtonLink;
