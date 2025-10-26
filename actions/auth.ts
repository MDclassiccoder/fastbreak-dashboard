'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase'
import { handleServerAction, ActionResponse } from '@/lib/action-utils'

export async function signUp(
  email: string,
  password: string
): Promise<ActionResponse> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error

    revalidatePath('/', 'layout')
    return null
  })
}

export async function signIn(
  email: string,
  password: string
): Promise<ActionResponse> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    revalidatePath('/', 'layout')
    return null
  })
}

export async function signOut(): Promise<ActionResponse> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { error } = await supabase.auth.signOut()

    if (error) throw error

    revalidatePath('/', 'layout')
    redirect('/login')
  })
}

export async function getUser() {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}