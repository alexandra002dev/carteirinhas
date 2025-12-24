import Image from "next/image";
import { UserProgress } from "../dashboard/_components/use-progress";
import { ButtonSignOut } from "../dashboard/_components/button-signout";

interface Props {
  name?: string;
  displayPercentage: number;
}
export const Header = ({ name, displayPercentage }: Props) => {
  return (
    <header className="h-20 w-full border-b-2 border-slate-200/50 px-4 fixed top-0 bg-white/80 backdrop-blur-md z-[100] transition-all shadow-2xl">
      <div className="max-w-xl mx-auto flex items-center justify-between h-full">
        <div className="flex items-center gap-x-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <Image
              src={"/icon.png"}
              alt="Logo"
              width={42}
              height={42}
              className="relative rounded-xl"
            />
          </div>
          <div className="flex flex-col">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">
              Jornada de
            </p>
            <h1 className="text-lg font-black text-slate-800 leading-none">
              {name}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          <UserProgress points={displayPercentage} />
          <ButtonSignOut />
        </div>
      </div>
    </header>
  );
};
