import Image from "next/image";
import { UserProgress } from "../dashboard/_components/use-progress";
import { ButtonSignOut } from "../dashboard/_components/button-signout";

interface Props {
  name?: string;
  displayPercentage: number;
}
export const Header = ({ name, displayPercentage }: Props) => {
  return (
    <header className="h-20 w-full border-b-2 border-slate-200/50 px-4 fixed top-0 bg-white/80 backdrop-blur-md z-[100] shadow-sm">
      <div className="max-w-xl mx-auto flex items-center md:justify-between h-full gap-x-2">
        {/* LADO ESQUERDO: Logo e Nome */}
        <div className="flex items-center gap-x-2 min-w-0 flex-shrink">
          <div className="relative flex-shrink-0">
            <Image
              src={"/icon.png"}
              alt="Logo"
              width={35} // Reduzi um pouco para ganhar espaço no mobile
              height={35}
              className="relative rounded-xl"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <p className="text-[10px] font-bold text-slate-500 uppercase leading-tight">
              Jornada de
            </p>
            <h1 className="text-sm font-black text-slate-800 leading-none truncate">
              {name}
            </h1>
          </div>
        </div>

        {/* LADO DIREITO: Progresso e Sair */}
        <div className="flex items-center gap-x-10 flex-shrink-0">
          {/* Container para o UserProgress com largura controlada se necessário */}
          <div className="scale-90 sm:scale-100 origin-right">
            <UserProgress points={displayPercentage} />
          </div>
          <ButtonSignOut />
        </div>
      </div>
    </header>
  );
};
