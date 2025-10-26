export type Event = {
  id: string
  user_id: string
  name: string
  sport_type: string
  date_time: string
  description: string | null
  created_at: string
  updated_at: string
}

export type Venue = {
  id: string
  event_id: string
  name: string
  address: string | null
  created_at: string
}

export type EventWithVenues = Event & {
  venues: Venue[]
}

export type CreateEventData = {
  name: string
  sport_type: string
  date_time: string
  description?: string
  venues: {
    name: string
    address?: string
  }[]
}