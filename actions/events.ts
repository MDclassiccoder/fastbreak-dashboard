'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase'
import { CreateEventData, EventWithVenues } from '@/lib/types'
import { handleServerAction, ActionResponse } from '@/lib/action-utils'

export async function getEvents(
  searchQuery?: string,
  sportFilter?: string
): Promise<ActionResponse<EventWithVenues[]>> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    let query = supabase
      .from('events')
      .select('*, venues(*)')
      .order('date_time', { ascending: true })

    if (searchQuery) {
      query = query.ilike('name', `%${searchQuery}%`)
    }

    if (sportFilter && sportFilter !== 'all') {
      query = query.eq('sport_type', sportFilter)
    }

    const { data, error } = await query

    if (error) throw error
    return data as EventWithVenues[]
  })
}

export async function getEventById(
  id: string
): Promise<ActionResponse<EventWithVenues>> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { data, error } = await supabase
      .from('events')
      .select('*, venues(*)')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as EventWithVenues
  })
}

export async function createEvent(
  eventData: CreateEventData
): Promise<ActionResponse<EventWithVenues>> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) throw new Error('User not authenticated')

    const { venues, ...eventFields } = eventData

    const { data: event, error: eventError } = await supabase
      .from('events')
      .insert({
        ...eventFields,
        user_id: user.id,
      })
      .select()
      .single()

    if (eventError) throw eventError

    if (venues.length > 0) {
      const { error: venuesError } = await supabase.from('venues').insert(
        venues.map((venue) => ({
          event_id: event.id,
          name: venue.name,
          address: venue.address || null,
        }))
      )

      if (venuesError) throw venuesError
    }

    const { data: fullEvent } = await supabase
      .from('events')
      .select('*, venues(*)')
      .eq('id', event.id)
      .single()

    revalidatePath('/dashboard')
    return fullEvent as EventWithVenues
  })
}

export async function updateEvent(
  id: string,
  eventData: CreateEventData
): Promise<ActionResponse<EventWithVenues>> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { venues, ...eventFields } = eventData

    const { error: eventError } = await supabase
      .from('events')
      .update(eventFields)
      .eq('id', id)

    if (eventError) throw eventError

    await supabase.from('venues').delete().eq('event_id', id)

    if (venues.length > 0) {
      const { error: venuesError } = await supabase.from('venues').insert(
        venues.map((venue) => ({
          event_id: id,
          name: venue.name,
          address: venue.address || null,
        }))
      )

      if (venuesError) throw venuesError
    }

    const { data: fullEvent } = await supabase
      .from('events')
      .select('*, venues(*)')
      .eq('id', id)
      .single()

    revalidatePath('/dashboard')
    return fullEvent as EventWithVenues
  })
}

export async function deleteEvent(id: string): Promise<ActionResponse> {
  return handleServerAction(async () => {
    const supabase = await createServerSupabaseClient()

    const { error, count } = await supabase
      .from('events')
      .delete({ count: 'exact' })
      .eq('id', id)

    if (error) throw error
    
    // Check if any rows were actually deleted
    if (count === 0) {
      throw new Error('You do not have permission to delete this event')
    }

    revalidatePath('/dashboard')
    return null
  })
}