import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib'

const base =
  'w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-base text-ink placeholder:text-slate/70 transition-colors focus:border-cobalt focus:outline-none'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(base, 'min-h-12', className)} {...props} />
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(base, 'min-h-32 resize-y', className)} {...props} />
}
