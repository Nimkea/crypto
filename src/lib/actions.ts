"use server";

import { signIn as signInAuth, signOut as signOutAuth } from "@/lib/auth";
import { diagnoseBinanceApiError } from "@/ai/flows/binance-api-error-insights";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export async function signIn(prevState: any, formData: FormData) {
  try {
    const parsed = loginSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!parsed.success) {
      return { message: "Invalid form data.", errors: parsed.error.flatten().fieldErrors };
    }

    await signInAuth(parsed.data);
  } catch (error: any) {
    if (error.type === 'CredentialsSignin') {
      return { message: "Invalid username or password.", errors: {} };
    }
    return { message: "An unknown error occurred.", errors: {} };
  }
  revalidatePath("/");
  redirect("/portfolio");
}

export async function signOut() {
  await signOutAuth();
  revalidatePath("/");
  redirect("/");
}

const apiErrorSchema = z.object({
  errorMessage: z.string().min(10, "Error message is too short."),
});

export async function getApiErrorInsights(prevState: any, formData: FormData) {
  const parsed = apiErrorSchema.safeParse({
    errorMessage: formData.get("errorMessage"),
  });

  if (!parsed.success) {
    return {
      message: "Invalid input.",
      errors: parsed.error.flatten().fieldErrors,
      result: null,
    };
  }

  try {
    const result = await diagnoseBinanceApiError({
      errorMessage: parsed.data.errorMessage,
    });
    return { message: "Success", errors: {}, result };
  } catch (e) {
    return {
      message: "Failed to get insights from AI.",
      errors: {},
      result: null,
    };
  }
}
