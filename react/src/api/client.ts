import type {
  ApiErrorResponse,
  ApiResponse,
  Consultation,
  ConsultationRequest,
  ContactMessage,
  ContactRequest,
  JournalEntry,
  Service,
  Testimonial,
} from '../types/api'

const API_BASE = '/api/v1'

export class ApiError extends Error {
  readonly status: number
  readonly errors: Record<string, string[]>

  constructor(message: string, status: number, errors: Record<string, string[]> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    })
  } catch {
    throw new ApiError('Unable to reach the server. Please try again later.', 0)
  }

  let body: unknown = null
  try {
    body = await response.json()
  } catch {
    // Non-JSON responses are handled below using the status code.
  }

  if (!response.ok) {
    const error = body as Partial<ApiErrorResponse> | null
    throw new ApiError(
      error?.message ?? `Request failed (${response.status}). Please try again.`,
      response.status,
      error?.errors ?? {},
    )
  }

  return body as T
}

export const api = {
  getServices: () => request<Service[]>('/services'),
  getFeaturedServices: () => request<Service[]>('/services/featured'),
  getService: (id: string) => request<Service>(`/services/${encodeURIComponent(id)}`),
  getTestimonials: () => request<Testimonial[]>('/testimonials'),
  getJournal: () => request<JournalEntry[]>('/journal'),
  getJournalEntry: (id: string) => request<JournalEntry>(`/journal/${encodeURIComponent(id)}`),
  submitContact: (payload: ContactRequest) =>
    request<ApiResponse<ContactMessage>>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitConsultation: (payload: ConsultationRequest) =>
    request<ApiResponse<Consultation>>('/consultation', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
