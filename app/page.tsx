import Image from "next/image";
import ButtonPrimary from "@/components/ui/alexandria-custom-components/ButtonPrimary";
import ButtonDestructive from "@/components/ui/alexandria-custom-components/ButtonDestructive";
import ButtonOutline from "@/components/ui/alexandria-custom-components/ButtonOutline";
import ButtonSecondary from "@/components/ui/alexandria-custom-components/ButtonSecondary";
import ButtonGhost from "@/components/ui/alexandria-custom-components/ButtonGhost";
import ButtonLink from "@/components/ui/alexandria-custom-components/ButtonLink";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="bg-[#333333]/50 bg-image-alexandria-primary font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="flex flex-wrap gap-4">
          <ButtonPrimary>ButtonPrimary</ButtonPrimary>
          <ButtonDestructive>ButtonDestructive</ButtonDestructive>
          <ButtonOutline>ButtonOutline</ButtonOutline>
          <ButtonSecondary>ButtonSecondary</ButtonSecondary>
          <ButtonGhost>ButtonGhost</ButtonGhost>
          <ButtonLink>ButtonLink</ButtonLink>
        </div>  

        {/* Card Light (padrão) */}
        <Card className="w-[400px]">
          <CardHeader>
            <CardTitle>O que é Lex Energy Alliance?</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Uma comunidade estratégica que conecta usinas em todo o Brasil,
              oferecendo inteligência de mercado, oportunidades de networking e
              um selo de reconhecimento que garante credibilidade no setor. Ao
              fazer parte, sua usina passa a ser reconhecida como protagonista
              em um ecossistema sólido e colaborativo. Você ganha reputação,
              acesso a novidades do mercado e a chance de se conectar com
              players estratégicos.
            </CardDescription>
          </CardContent>
        </Card>

        {/* Card Dark */}
        <Card dark className="w-[400px]">
          <CardHeader>
            <CardTitle>O que é Lex Energy Alliance?</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Uma comunidade estratégica que conecta usinas em todo o Brasil,
              oferecendo inteligência de mercado, oportunidades de networking e
              um selo de reconhecimento que garante credibilidade no setor. Ao
              fazer parte, sua usina passa a ser reconhecida como protagonista
              em um ecossistema sólido e colaborativo. Você ganha reputação,
              acesso a novidades do mercado e a chance de se conectar com
              players estratégicos.
            </CardDescription>
          </CardContent>
        </Card>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
