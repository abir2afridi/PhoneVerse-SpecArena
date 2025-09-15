export interface Phone {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  specifications: {
    display: {
      size: string
      resolution: string
      type: string
      refreshRate?: string
    }
    processor: {
      chipset: string
      cpu: string
      gpu: string
    }
    memory: {
      ram: string[]
      storage: string[]
    }
    camera: {
      rear: string
      front: string
      features: string[]
    }
    battery: {
      capacity: string
      charging: string
      wireless?: boolean
    }
    connectivity: {
      network: string[]
      wifi: string
      bluetooth: string
      nfc?: boolean
    }
    design: {
      dimensions: string
      weight: string
      colors: string[]
      material: string
    }
    os: string
  }
  features: string[]
  pros: string[]
  cons: string[]
  rating: number
  reviewCount: number
  releaseDate: string
  availability: "available" | "coming-soon" | "discontinued"
  category: "flagship" | "mid-range" | "budget" | "gaming" | "camera"
}

export interface Brand {
  id: string
  name: string
  logo: string
  description: string
  phoneCount: number
  established: string
  headquarters: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  publishedAt: string
  category: "news" | "review" | "comparison" | "guide"
  tags: string[]
  readTime: number
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  favorites: string[]
  priceAlerts: {
    phoneId: string
    targetPrice: number
  }[]
}

export interface Comparison {
  id: string
  phones: Phone[]
  createdAt: string
}
