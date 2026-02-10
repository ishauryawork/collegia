"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
    // In a real app, you would validate credentials here.
    // For now, we accept any login.

    const email = formData.get("email");
    // const password = formData.get("password"); // Not verifying password for now

    // Set a simple auth cookie
    cookies().set("auth_token", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: "/",
    });

    // Redirect to home page
    redirect("/");
}

export async function logout() {
    cookies().delete("auth_token");
    redirect("/login");
}
