"use client"

import Image from "next/image";
import { useState } from "react";
import { submitToSheet } from "./api";

export default function Home() {
  const [ name, setName ] = useState<string>("")
  const [ number, setNumber ] = useState<string>("")

  const [ error, setError ] = useState<string>("")
  const [ isSubmitting, setIsSubmitting ] = useState<boolean>(false)
  const [ isSuccess, setIsSuccess ] = useState<boolean>(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset error
    setError("")
    setIsSuccess(false)

    if (!name) {
      setError("Name is required.")
      return
    }

    if (!number) {
      setError("WhatsApp Contact Number is required.")
      return
    }

    setIsSubmitting(true)

    const result = await submitToSheet({ name, whatsapp: number})

    if (result.success) {
      setIsSuccess(true)
      setName("")
      setNumber("")
    } else {
      setError("Failed to save. Please try again.")
    }

    setIsSubmitting(false)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-8 bg-[#f4f4f4] gap-8 font-sans text-black text-xl">
      <h1 className="font-black text-3xl max-w-md text-center hidden">Stop asking <br/> “Which area? <br/> Got photo? <br/> When free?” <br/> 10 times a day.</h1>
      <h1 className="font-black text-3xl max-w-md text-center">Stop asking “Which area? Got photo? When free?” 10 times a day.</h1>

      <Image
        src={"/images/messages.webp"}
        alt="Chat Example"
        width={296}
        height={501}
        className="max-w-sm w-full"
      />

      <p className="w-full max-w-md">I’m Jayden, a local CS Student here in Penang. And, I noticed local contractors <span className="font-bold">spending hours every week on WhatsApp</span> asking customers the same questions.</p>

      <Image
        src={"/images/new-job.webp"}
        alt="Chat Example"
        width={370}
        height={187}
        className="max-w-sm w-full"
      />

      <p className="w-full max-w-md">I want to fix this. And, the idea is to create a link to a simple form that you can send to customers to <span className="font-bold">get all job details in one go.</span></p>

      <Image
        src={"/images/form.webp"}
        alt="Chat Example"
        width={411}
        height={848}
        className="max-w-sm w-full"
      />

      <p className="w-full max-w-md">But, instead of guessing what features you need, I want to <span className="font-bold">build this tool together with you.</span></p>
      <p className="w-full max-w-md">Drop your number below and I will reach out to ask about your daily headaches so I can code the exact solution that actually saves you time.</p>

      <form className="flex w-full flex-col max-w-md" onSubmit={onSubmit}>
        <label className="mb-2 block font-medium">
          Name <span className="text-[#C00206]">*</span>
        </label>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Tan"
          className="py-2 w-full rounded-xl border border-brand-light-gray px-4 outline-none transition placeholder:text-brand-light-gray focus:border-brand-blue focus:ring-2"
        />

        <label className="mt-4 mb-2 block font-medium">
          WhatsApp Contact Number <span className="text-[#C00206]">*</span>
        </label>
        <input
          required
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          placeholder="012-345 6789"
          className="py-2 w-full rounded-xl border border-brand-light-gray px-4 outline-none transition placeholder:text-brand-light-gray focus:border-brand-blue focus:ring-2"
        />

        <div className="mt-8 flex flex-col w-full items-center justify-center gap-2">
          {error && (
            <p className="text-[#C00206] text-base text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="font-bold text-2xl bg-black text-white rounded-lg px-4 py-2 shadow-sm active:scale-98 transition-transform"
          >
            {isSubmitting ? "Submitting..." : "Let's Build Together! 🛠️"}
          </button>
        </div>
      </form>
    </main>
  );
}
