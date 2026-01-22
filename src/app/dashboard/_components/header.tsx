import Image from "next/image";

import { ButtonSignOut } from "./button-signout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
interface Props {
  name?: string;
}
export const Header = ({ name }: Props) => {
  return (
    <header className="flex w-full items-center  px-4 py-1  border-b border-slate-200 bg-slate-50 sticky top-0 z-10 shadow-md ">
      <div className="flex items-center justify-between gap-x-4 w-full ">
        <div className="flex items-center">
          <Image
            src="/church.png"
            alt="Logo"
            width={50}
            height={50}
            className="text-center"
          />
          <div>
            <h1 className="text-lg font-bold">Bom dia, {name}!</h1>
            <p className="text-sm text-accent-foreground">
              Aqui está o resumo da sua igreja hoje
            </p>
          </div>
        </div>
        <ButtonSignOut />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText("1234");
              }}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
