"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { Logout } from "@/app/(admin)/dashboard/(index)/lib/actions";
import { ActionResult } from "@/types";

const initialState: ActionResult = { error: "" };

function LogoutSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <>
      {pending && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-5 shadow-lg">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0D5CD7] border-t-transparent" />
            <p className="text-sm font-medium text-slate-700">Logging out...</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {/* <ArrowUpRightIcon className={pending ? "animate-spin" : ""} /> */}
        <span>Log out</span>
      </button>
    </>
  );
}

type UserMenuProps = {
  user: {
    name: string;
  };
};

export function UserMenu({ user }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex h-[48px] w-[48px] shrink-0 overflow-hidden rounded-full border border-[#E5E5E5] bg-transparent p-1"
          aria-label="Open user menu"
        >
          <Image
            src="/assets/photos/p4.png"
            className="h-full w-full rounded-full object-cover"
            alt="photo"
            width={48}
            height={48}
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 bg-white">
        <DropdownMenuLabel>Hi, {user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/account">Profile</Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/orders">My Orders</Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/settings">Settings</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
