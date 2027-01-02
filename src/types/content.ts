/* The shape of everything the website says about the company: what src/services gives to the pages.
   Today it comes from the files in src/data, later it can come from a server. */

export interface Company {
  /** one sentence about the company, for the footer and for search engines */
  text: string
  phone: string
  phoneLink: string
  phone2: string
  phone2Link: string
  whatsapp: string
  whatsappText: string
  mail: string
  office: string
  /** the same address in parts, for search engines */
  officeParts: { street: string; city: string; code: string; state: string; country: string }
  officeMap: string
  godown: string
  godownMap: string
  post: string
  postMap: string
}

/** a 3D model beside a text, src/engine/bench. All but the name have a default */
export interface ModelView {
  face?: string
  way?: string
  span?: string
  stops?: string
  yaw?: string
  pitch?: string
  zoom?: string
  shift?: string
  dark?: string
  p?: string
  sway?: string
  most?: string
}
export interface ModelStory {
  name: string
  title: string
  text: string
  alt: string
  /** the wall panel has several faces to choose from */
  faces?: boolean
  face?: string
  view?: ModelView
}

// ---- services
export interface ServiceName {
  id: string
  name: string
  /** on a small button */
  short: string
  /** on the button that leads to the enquiry */
  ask: string
}
export interface Service extends ServiceName {
  title: string
  line: string
  lead: string
  alt: string
  /** which part of the picture always stays in view */
  focus?: string
  /** other names of the card picture and of the wide picture than the id */
  pic?: string
  scene?: string
  does: [name: string, text: string][]
  facts: [name: string, text: string][]
  model?: ModelStory
  /** the category of products that belongs to it, and the products that are shown on its page */
  shelf?: string
  products?: string[]
  /** projects that show it best, before all others */
  seenIn?: string[]
}

// ---- projects
export interface Photo {
  /** name in assets/images/projects */
  n: string
  alt: string
  note: string
}
export interface Project {
  slug: string
  title: string
  kind: string
  /** further categories */
  also?: string[]
  services: string[]
  materials: string[]
  overview: string[]
  photos: Photo[]
  /** width and place in the portfolio, and the form of its picture */
  size: string
  ratio?: string
  location?: string
  hidden?: boolean
  model: ModelStory
}
export type Cinema = [name: string, towns: string, screens: number | null]
/** width and height of the pictures, and the part of a project photo that stays in view */
export interface PhotoBook {
  sizes: Record<string, [width: number, height: number]>
  focus: Record<string, string>
  /** the wide pictures of the services */
  scenes: Record<string, [width: number, height: number]>
}
export interface Portfolio {
  /** in the order of the buttons above the portfolio */
  categories: string[]
  /** the six projects on the landing page */
  landing: string[]
  projects: Project[]
  cinemas: Cinema[]
}
/** the figures on About Us. They are counted, never written by hand */
export interface Figures {
  screens: number
  cinemas: number
  towns: number
  services: number
  projects: number
  makers: number
}

// ---- products
export interface Finish {
  id: string
  name: string
  colour: string
}
export interface Maker {
  id: string
  name: string
  what: string
  w: number
  h: number
}
export interface ProductCategory {
  id: string
  name: string
  line: string
}
export interface Product {
  id: string
  cat: string
  name: string
  line: string
  picture: string
  finishes: Finish[]
  service: string
  texture?: string
  maker?: string
  use?: string
  pattern?: string
  fact?: string
  /** the finish that is shown first */
  first?: string
  /** false: cannot be shown on the VR page */
  room?: boolean
  /** 'vr': only on the VR page */
  only?: string
}
export interface Range {
  categories: ProductCategory[]
  makers: Maker[]
  products: Product[]
}
/** what the script of the Products page needs to know */
export type ShopProduct = Omit<Product, 'line' | 'fact' | 'service' | 'first' | 'only' | 'room'>
export interface ShopCatalogue {
  kind: Record<string, string>
  makers: Record<string, string>
  products: ShopProduct[]
}
/** what the VR page needs to know */
export type RoomProduct = Pick<Product, 'id' | 'cat' | 'name' | 'picture' | 'finishes' | 'line' | 'maker'>
export interface RoomCatalogue {
  categories: { id: string; name: string }[]
  products: RoomProduct[]
  makers: { id: string; name: string }[]
}

// ---- landing page
/** a part of a room that is told in the film. The key in the list is its place in the film (engine/film/stories) */
export interface Story {
  /** for screen readers: the part and its room */
  label: string
  title: string
  /** one short line below the title, while several parts are seen at once */
  line?: string
  text: string
  /** the picture that stands here without the film */
  still?: string
  alt?: string
  inside?: {
    /** on the button that opens it */
    ask: string
    parts: { name: string; text: string }[]
    /** the layers can be pulled apart with a slider: the number of the film that it moves */
    pull?: string
  }
}
export interface Landing {
  stories: Record<string, Story>
  offers: { service: string; name: string }[]
  materials: { product: string; picture: string; alt: string; name: string; text: string }[]
  carpets: { look: string; name: string; alt: string }[]
  /** what the pictures of one room in several finishes show */
  rooms: string[]
}
