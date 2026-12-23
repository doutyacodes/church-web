"use client";

import React from "react";
import Link from "next/link";
import { logIn } from "@/lib/matrimony/actions";
import { PhotoForm } from "./Layouts";
import { Button, FormError, Input, linkClass, useRun } from "./ui";

function LoginForm({ area, emailLabel }: { area: "member" | "admin"; emailLabel: string }) {
  const { run, leave, pending, error } = useRun();
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(() => logIn(area, form), ({ next }) => leave(next), true);
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      <Input label={emailLabel} name="email" type="email" autoComplete="username" required />
      <Input label="Password" name="password" type="password" autoComplete="current-password" required />
      <FormError>{error}</FormError>
      <Button type="submit" className="sm:!w-full" disabled={pending}>{pending ? "Please wait…" : "Log In"}</Button>
    </form>
  );
}

export function MatrimonyLogin() {
  return (
    <PhotoForm title="Log in to Matrimony" intro="Parents, sons and daughters each have their own login.">
      <LoginForm area="member" emailLabel="Email" />
      <div className="mt-8 space-y-2 border-t border-[#ece8e1] pt-6 text-[15.5px] leading-[1.6]">
        <p>New here? <Link href="/matrimony/register" className={linkClass}>Create an account</Link></p>
        <p>Did your parent send you a link? Open it to create your login.</p>
      </div>
    </PhotoForm>
  );
}

export function AdminLogin() {
  return (
    <PhotoForm title="Admin login" intro="For the matrimony team only.">
      <LoginForm area="admin" emailLabel="Work email" />
    </PhotoForm>
  );
}
