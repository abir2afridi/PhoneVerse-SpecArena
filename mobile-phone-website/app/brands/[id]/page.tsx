import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { phones, brands } from "@/lib/mock-data"
import Link from "next/link"
import { BrandPhonesClient } from "@/components/brand-phones-client"

interface BrandPageProps {
  params: {
    id: string
  }
}

export default function BrandPage({ params }: BrandPageProps) {
  const brand = brands.find((b) => b.id === params.id)

  if (!brand) {
    notFound()
  }

  const brandPhones = phones.filter((p) => {
    const b = p.brand.toLowerCase()
    if (brand.id === "xiaomi") {
      return b === "xiaomi" || b === "redmi" || b === "poco"
    }
    return b === brand.name.toLowerCase()
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Brand Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6">
            <img src={brand.logo || "/placeholder.svg"} alt={brand.name} className="w-full h-full object-contain" />
          </div>
          <h1 className="text-4xl font-bold mb-4">{brand.name}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">{brand.description}</p>
          <div className="flex justify-center space-x-8 text-sm text-muted-foreground">
            <div>
              <span className="font-semibold text-foreground">{brand.phoneCount}</span>
              <div>Models Available</div>
            </div>
            <div>
              <span className="font-semibold text-foreground">{brand.established}</span>
              <div>Established</div>
            </div>
            <div>
              <span className="font-semibold text-foreground">{brand.headquarters}</span>
              <div>Headquarters</div>
            </div>
          </div>
        </div>

        <BrandPhonesClient brand={brand} phones={brandPhones} />
      </div>
    </div>
  )
}
