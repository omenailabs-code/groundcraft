import { redirect } from 'next/navigation'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
})

export default async function RegisterPage() {
  async function action(formData: FormData) {
    'use server'
    
    const validatedFields = schema.parse({
      email: formData.get('email'),
      password: formData.get('password'),
      name: formData.get('name'),
    })

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedFields.email }
    })

    if (existingUser) {
      return redirect('/login?error=Email already in use')
    }

    const hashedPassword = await bcrypt.hash(validatedFields.password, 10)
    
    await prisma.user.create({
      data: {
        email: validatedFields.email,
        password: hashedPassword,
        name: validatedFields.name,
        role: 'HOMEOWNER',
      }
    })

    redirect('/login?success=Account created')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <form action={action} className="flex flex-col gap-4 w-full max-w-md p-8 border border-amber rounded-lg">
        <h1 className="text-3xl font-bold text-amber">Create an Account</h1>
        <input name="name" placeholder="Full Name" className="p-2 border border-gray-700 rounded" required />
        <input name="email" type="email" placeholder="Email" className="p-2 border border-gray-700 rounded" required />
        <input name="password" type="password" placeholder="Password" className="p-2 border border-gray-700 rounded" required />
        <button type="submit" className="bg-amber p-2 rounded font-bold">Register</button>
      </form>
    </div>
  )
}
