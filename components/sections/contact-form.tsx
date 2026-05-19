"use client";

import type { FormEvent, ReactNode } from "react";

export type ContactFormProps = {
  children: ReactNode;
};

export function ContactForm({ children }: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="flex flex-col gap-7" onSubmit={handleSubmit}>
      {children}
    </form>
  );
}
