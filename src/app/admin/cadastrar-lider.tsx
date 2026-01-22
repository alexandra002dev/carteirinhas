"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client"; // Ajuste conforme seu arquivo de auth
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner"; // Ou seu componente de notificação
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    // const session = await auth.api.getSession({
    //   headers: await headers(),
    // });
    e.preventDefault();
    setLoading(true);

    //   try {
    //     await authClient.forgetPassword({
    //       email,
    //       redirectTo: "/reset-password",
    //     });
    //     toast.success("Enviamos um link para o seu e-mail!");
    //   } catch (error) {
    //     toast.error("Ocorreu um erro ao tentar enviar o e-mail.");
    //   } finally {
    //     setLoading(false);
    //   }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Esqueci minha senha
          </CardTitle>
          <CardDescription>
            Digite seu e-mail abaixo para receber o link de redefinição.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail cadastrado</Label>
              <Input
                id="email"
                type="email"
                placeholder="pastor@igreja.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? "Enviando..." : "Enviar link de recuperação"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
