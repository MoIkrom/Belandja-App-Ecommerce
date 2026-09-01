"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ActionResult } from "@/types";
import { ArrowUpRightIcon, LogOut } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Logout } from "../lib/actions";
import { TooltipProvider } from "@/components/ui/tooltip";

const initialState: ActionResult = {
  error: "",
};
function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <>
      {pending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-5 shadow-lg">
            <div className="h-8 w-8 animate-spin rounded-full border-4  border-[#0D5CD7] border-t-transparent" />
            <p className="text-sm font-medium text-slate-700">Logging out...</p>
          </div>
        </div>
      )}

      <Button
        style={{ borderRadius: "10px", backgroundColor: "#0D5CD7", color: "white" }}
        type="submit"
        aria-label="Logout"
        variant="outline"
        disabled={pending}
      >
        <ArrowUpRightIcon className={pending ? "animate-spin" : ""} />
        {pending ? "Loading..." : "logout"}
      </Button>
    </>
  );
}
export default function FormLogout() {
  const [state, formAction] = useFormState(Logout, initialState);
  const { pending } = useFormStatus();

  return (
    <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
      <div className="flex items-start gap-2">
        <form action={formAction}>
          <LogoutButton />
        </form>
      </div>
    </nav>
  );
}
