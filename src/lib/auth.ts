import "server-only";
import { cookies } from "next/headers";
import { User, users } from "@/lib/data";
import { redirect } from "next/navigation";

class AuthError extends Error {
  type: string;
  constructor(message: string, type: string) {
    super(message);
    this.type = type;
  }
}

export async function signIn(credentials: { username: string, password?: string }) {
  const user = users.find((u) => u.username === credentials.username);

  // In a real app, you'd also check the password.
  // We're skipping that for this mock implementation.
  if (!user) {
    throw new AuthError("Invalid username or password", "CredentialsSignin");
  }

  const session = {
    userId: user.id,
    username: user.username,
    avatar: user.avatar,
    isLoggedIn: true,
  };

  cookies().set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // One week
    path: "/",
  });
}

export async function signOut() {
  cookies().delete("session");
}

export async function getSession() {
  const sessionCookie = cookies().get("session")?.value;
  if (!sessionCookie) return null;

  try {
    return JSON.parse(sessionCookie) as {
      userId: string;
      username: string;
      avatar: string;
      isLoggedIn: boolean;
    };
  } catch (error) {
    console.error("Failed to parse session cookie:", error);
    return null;
  }
}

export async function protectPage() {
    const session = await getSession();
    if (!session) {
        redirect('/login');
    }
    return session;
}
