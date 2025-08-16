"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
import { ExclamationCircleIcon } from "@heroicons/react/24/solid";

export default function WaitlistForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      terms: false,
    },
  });

  const onSubmit = async (data: WaitlistFormValues) => {
    console.log("Data form valid:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Email "${data.email}" Valid dan siap dikirim!`);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900 backdrop-blur-md rounded-xl shadow-lg p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <input
            {...register("email")}
            type="email"
            placeholder="Masukan email anda..."
            className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus: outline-none focus:ring-2 focus:ring-indigo-500"
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
          />
          {errors.email && (
            <p
              id="email-error"
              className="flex items-center gap-1 text-red-400 text-sm mt-1"
            >
              <ExclamationCircleIcon className="h-4 w-4 text-red-500" />
              {errors.email.message}
            </p>
          )}
        </div>
        <label
          htmlFor="terms"
          className="flex flex-col gap-1 text-sm text-slate-300"
        >
          <div className="flex items-center gap-2">
            <input
              id="terms"
              type="checkbox"
              {...register("terms")}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 rounded"
            />
            <span>
              Saya setuju dengan{" "}
              <a className="text-indigo-400 hover:underline">
                Syarat & Ketentuan
              </a>
            </span>
          </div>

          {errors.terms && (
            <p className="flex items-center gap-1 text-red-400 text-sm mt-1">
              <ExclamationCircleIcon className="h-4 w-4 text-red-500" />
              {errors.terms.message}
            </p>
          )}
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
        >
          {isSubmitting ? "Memeriksa..." : "Daftar Tunggu"}
        </button>
      </form>
    </div>
  );
}
