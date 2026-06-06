import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type UserType = 'Nova' | 'Anchor' | 'Bridge' | 'Drifter'

export interface Profile {
  id: string
  username: string
  user_type: UserType
  creed_level: number
  creed_entries: string[]
  planet_ids: string[]
  clash_count: number
  created_at: string
}

export interface Planet {
  id: string
  name: string
  category: string
  color: string
  description: string
  core_creed: string[]
  member_count: number
  clash_count: number
  stability: number
  position_x: number
  position_y: number
  created_at: string
}

export interface Post {
  id: string
  planet_id: string
  user_id: string
  content: string
  user_type: UserType
  username: string
  agree_count: number
  disagree_count: number
  created_at: string
}
