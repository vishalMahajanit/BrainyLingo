const BASE_URL = 'https://mxpertztestapi.onrender.com/api/sciencefiction'

export type ApiStory = {
  _id: string
  Title?: string
  Image?: string[] | string
  Status?: string
  Storyadvenure?: {
    Storytitle?: string
    content?: Array<{
      Storyimage?: string[]
      Paragraph?: string[]
      _id?: string
    }>
  }
  Wordexplore?: Array<{
    Storytitle?: string
    Storyttext?: string
    Storyimage?: string[]
    Storyitext?: string
    Synonyms?: string
    Antonyms?: string
    Noun?: string
    _id?: string
  }>
  Brainquest?: Array<{
    Question?: string
    Option?: string[]
    Answer?: string
    _id?: string
  }>
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return (await res.json()) as T
}

export async function getStories(): Promise<ApiStory[]> {
  return await fetchJson<ApiStory[]>(BASE_URL)
}

export async function getStoryById(id: string): Promise<ApiStory> {
  return await fetchJson<ApiStory>(`${BASE_URL}/${encodeURIComponent(id)}`)
}

export function getImageUrl(imageName?: string) {
  if (!imageName) return ''
  return `https://ik.imagekit.io/dev24/${imageName}`
}

export function getPrimaryImage(story: ApiStory): string | undefined {
  const img = story.Image
  if (!img) return undefined
  return Array.isArray(img) ? img[0] : img
}

