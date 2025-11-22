import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { Icons } from "@/components/icons";
import Link from "next/link";

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/portfolio");
  }

  return (
    <div className="flex h-full min-h-[calc(100vh-10rem)] items-center justify-center">
      <div className="w-full max-w-md p-8 space-y-8">
        <div className="flex flex-col items-center text-center">
           <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">CryptoTrade Pro</span>
          </Link>
          <h1 className="text-2xl font-bold mt-4">Welcome back</h1>
          <p className="text-muted-foreground">
            Enter your username to sign in to your account.
          </p>
        </div>
        <AuthForm />
        <p className="text-center text-sm text-muted-foreground">
          This is a mock authentication. Any registered username will work.
        </p>
      </div>
    </div>
  );
}
