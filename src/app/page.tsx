import Link from "next/link";
import { LoginForm } from "./_components/login-form";
import Image from "next/image";
import { BookAIcon, BookIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center flex flex-col items-center">
          <BookIcon className="w-12 h-12 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight text-center text-slate-900 dark:text-white mb-2">
            Secretaria <span className="text-primary"> Escolar</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-center text-sm max-w-[280px]">
            Gestão de escolar
          </p>
        </div>

        <LoginForm />

        <div className="text-center text-sm">
          <p>
            Não tem uma conta?{" "}
            <Link
              href="/signup"
              className="hover:underline text-blue-600 font-bold"
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
