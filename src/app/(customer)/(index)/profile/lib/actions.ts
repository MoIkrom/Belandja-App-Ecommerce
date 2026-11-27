"use server"

import { getUser, lucia } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { ActionResult } from "@/types"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { deleteFile, uploadFile } from "@/lib/supabase"
import { revalidatePath } from "next/cache"

export async function updateProfile(
    _: unknown,
    formData: FormData
): Promise<ActionResult> {
    const { session, user } = await getUser()

    if (!session || !user) {
        return { error: "Unauthorized" }
    }

    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim().toLowerCase()

    if (!name) {
        return { error: "Name is required" }
    }

    if (!email || !email.includes("@")) {
        return { error: "Enter a valid email address" }
    }

    try {
        const image = formData.get("image") as File | null
        let uploadedImage: string | undefined
        const currentUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: { image: true }
        })

        if (image && image.size > 0) {
            if (!image.type.startsWith("image/")) {
                return { error: "Please select a valid image file" }
            }
            if (image.size > 5 * 1024 * 1024) {
                return { error: "Profile image must be smaller than 5 MB" }
            }
            uploadedImage = await uploadFile(image, "users")
        }

        await prisma.user.update({
            where: { id: user.id },
            data: {
                name,
                email,
                ...(uploadedImage ? { image: uploadedImage } : {})
            }
        })

        if (uploadedImage && currentUser?.image) {
            await deleteFile(currentUser.image, "users")
        }

        revalidatePath("/profile")
        revalidatePath("/")
        return { error: "" }
    } catch {
        return { error: "Email is already used by another account" }
    }
}

export async function logout(): Promise<ActionResult> {
    const { session } = await getUser()

    if (!session) {
        return redirect("/sign-in")
    }

    await lucia.invalidateSession(session.id)
    const sessionCookie = lucia.createBlankSessionCookie()
    cookies().set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes
    )

    return redirect("/sign-in")
}
