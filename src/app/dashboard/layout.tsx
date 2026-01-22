import { auth } from "@/lib/auth";
import { Header } from "./_components/header";
import { headers } from "next/headers";

export const metadata = {
  title: "Dashboard",
};
// const session = await auth.api.getSession({
//   headers: await headers(),
// });

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
