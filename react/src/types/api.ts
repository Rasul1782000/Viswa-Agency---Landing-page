export interface Service {
  id: string
  name: string
  tagline: string | null
  description: string
  points: string[]
  price: number
  duration: number
  category: string
  image: string | null
  featured: boolean
  created_at: string
  updated_at: string
}

export interface Testimonial {
  id: string
  name: string
  quote: string
  rating: number
  image: string | null
  service: string | null
  date: string
  created_at: string
  updated_at: string
}

export interface JournalEntry {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  category: string | null
  read_time: string | null
  project: string | null
  published_at: string
  image: string | null
  tags: string[]
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  budget: string | null
  message: string
  service_interest: string | null
  read: boolean
  created_at: string
  updated_at: string
}

export interface Consultation {
  id: string
  name: string
  company: string | null
  email: string
  phone: string | null
  preferred_date: string | null
  focus_areas: string[]
  message: string | null
  created_at: string
  updated_at: string
}

export interface ApiResponse<T> {
  message: string
  data: T
}

export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
}

export interface ContactRequest {
  name: string
  email: string
  phone?: string
  company?: string
  budget?: string
  message: string
  service_interest?: string
}

export interface ConsultationRequest {
  name: string
  company?: string
  email: string
  phone?: string
  preferred_date?: string
  focus_areas: string[]
  message?: string
}
