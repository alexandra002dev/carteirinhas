import Image from "next/image";
import { UserProgress } from "../dashboard/_components/use-progress";
import { ButtonSignOut } from "../dashboard/_components/button-signout";
import { Flame } from "lucide-react";
interface Props {
  name?: string;
  displayPercentage: number;
  streak: number;
}
export const Header = ({ name, displayPercentage, streak }: Props) => {
  return (
    <header className="h-20 w-full border-b-2 border-slate-200/50 px-4 fixed top-0 bg-white/80 backdrop-blur-md z-[100] shadow-sm">
      <div className="max-w-xl mx-auto flex items-center md:justify-between h-full gap-x-2">
        {/* LADO ESQUERDO: Logo e Nome */}
        <div className="flex items-center gap-x-3 min-w-0 flex-shrink">
          <div className="relative flex-shrink-0">
            <Image
              src={"/icon.png"}
              alt="Logo"
              width={35} // Reduzi um pouco para ganhar espaço no mobile
              height={35}
              className="relative rounded-xl"
            />
            <div className="flex flex-col min-w-0">
              <p className="text-[8px] font-bold text-slate-500 uppercase leading-tight">
                Jornada de
              </p>
              <h1 className="text-[8px] font-black text-slate-800 leading-none truncate">
                {name}
              </h1>
            </div>
          </div>
        </div>

        {/* LADO DIREITO: Progresso e Sair */}
        <div className="flex items-center gap-x-2">
          {/* Widget de Ofensiva (Streak) */}
          <div className="flex items-center gap-x-1 bg-orange-50 px-2 py-1 rounded-full border border-orange-100 shadow-sm">
            <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
            <div className="flex items-center gap-x-1 text-orange-700">
              <span className="text-[11px] font-black">{streak || 0}</span>
              <span className="text-[9px] font-bold uppercase tracking-tighter">
                {streak === 1 ? "dia" : "dias"}
              </span>
            </div>
          </div>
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
