"use client"

import { ChangeEvent, useRef, useState } from "react"
import { ActionResult } from "@/types"
import { useFormState, useFormStatus } from "react-dom"
import { updateProfile } from "../lib/actions"
import { Camera, UserRound } from "lucide-react"

const initialState: ActionResult = { error: "" }

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-[#0D5CD7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#094fae] disabled:opacity-60"
        >
            {pending ? "Saving..." : "Save Changes"}
        </button>
    )
}

export default function ProfileForm({
    name,
    email,
    imageUrl
}: {
    name: string
    email: string
    imageUrl: string
}) {
    const [state, formAction] = useFormState(updateProfile, initialState)
    const [preview, setPreview] = useState(imageUrl)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            setPreview(URL.createObjectURL(file))
        }
    }

    return (
        <>
            {state.error !== "" && (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {state.error}
                </div>
            )}
            <form action={formAction} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2 flex items-center gap-5">
                    <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-[#EFF5FF] shadow-sm">
                        {preview ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={preview} alt={name} className="h-full w-full object-cover" />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-[#0D5CD7]">
                                <UserRound className="h-10 w-10" />
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#0D5CD7] text-white"
                            aria-label="Change profile image"
                        >
                            <Camera className="h-4 w-4" />
                        </button>
                    </div>
                    <div>
                        <p className="font-bold text-[#101828]">Profile Photo</p>
                        <p className="mt-1 text-sm text-[#6A7789]">JPG, PNG or WEBP. Max 5 MB.</p>
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="mt-3 rounded-full border border-[#E5E5E5] px-4 py-2 text-sm font-semibold text-[#616369]"
                        >
                            Change Image
                        </button>
                    </div>
                    <input
                        ref={inputRef}
                        type="file"
                        name="image"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </div>
                <label className="flex flex-col gap-2 text-sm font-semibold text-[#616369]">
                    Full Name
                    <input name="name" defaultValue={name} className="h-12 rounded-2xl border border-[#E5E5E5] px-4 text-base font-normal text-[#101828] outline-none transition focus:border-[#0D5CD7] focus:ring-2 focus:ring-[#0D5CD7]/10" />
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-[#616369]">
                    Email Address
                    <input name="email" type="email" defaultValue={email} className="h-12 rounded-2xl border border-[#E5E5E5] px-4 text-base font-normal text-[#101828] outline-none transition focus:border-[#0D5CD7] focus:ring-2 focus:ring-[#0D5CD7]/10" />
                </label>
                <div className="md:col-span-2 flex justify-end">
                    <SubmitButton />
                </div>
            </form>
        </>
    )
}
