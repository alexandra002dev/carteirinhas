import Link from "next/link";
import { LoginForm } from "./_components/login-form";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center flex flex-col items-center">
          <Image
            src="/icon.png"
            alt="Logo"
            width={100}
            height={100}
            className="text-center"
          />
          <h1 className="text-3xl font-bold">Comece sua leitura</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Leia a Bíblia inteira, do Gênesis ao Apocalipse.
          </p>
        </div>

        <LoginForm />

        <div className="text-center text-sm">
          <p>
            Não tem uma conta?{" "}
            <Link
              href="/signup"
              className="font-medium text-primary hover:underline"
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
