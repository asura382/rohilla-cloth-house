export type CategorySlug = 'women' | 'men' | 'ethnic' | 'fabrics'

export interface Look {
  id: string
  name: string
  fabric: string
  note: string
  image: string
  alt: string
}

export interface Collection {
  slug: CategorySlug
  name: string
  label: string
  tagline: string
  description: string
  intro: string
  image: string
  imageAlt: string
  looks: Look[]
}

export interface LookbookFrame {
  id: string
  image: string
  alt: string
  title: string
  note: string
  wide?: boolean
}
