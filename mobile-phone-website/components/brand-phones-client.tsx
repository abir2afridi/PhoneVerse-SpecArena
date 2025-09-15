"use client"

import { useMemo, useState } from "react"
import type { Brand, Phone } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star } from "lucide-react"
import Link from "next/link"

function getSeries(brandName: string, phoneName: string): string {
  const b = brandName.toLowerCase()
  const n = phoneName

  if (b === "xiaomi") {
    // Mi series
    if (/^Mi\s+/i.test(n)) return "Mi"
    // Xiaomi <number> ... => Xiaomi <number> Series (e.g., Xiaomi 14 Pro => Xiaomi 14 Series)
    const xi = n.match(/^Xiaomi\s+(\d+)([A-Za-z]*)/)
    if (xi) {
      const num = xi[1]
      const suffix = xi[2]?.toUpperCase() || ""
      if (suffix.startsWith("T")) return `Xiaomi ${num}T Series`
      return `Xiaomi ${num} Series`
    }
    return "Xiaomi"
  }

  if (b === "redmi") {
    if (/^Redmi\s+Note/i.test(n)) return "Redmi Note"
    if (/^Redmi\s+K/i.test(n)) return "Redmi K"
    if (/^Redmi\s+A/i.test(n)) return "Redmi A"
    if (/^Redmi\s+Pro/i.test(n)) return "Redmi Pro"
    if (/^Redmi\s+S/i.test(n)) return "Redmi S"
    if (/^Redmi\s+\d/i.test(n)) return "Redmi"
    return "Redmi"
  }

  if (b === "poco") {
    if (/^POCO\s+F/i.test(n)) return "POCO F"
    if (/^POCO\s+X/i.test(n)) return "POCO X"
    if (/^POCO\s+M/i.test(n)) return "POCO M"
    if (/^POCO\s+C/i.test(n)) return "POCO C"
    return "POCO"
  }

  // Default fallback
  return brandName
}

type Props = {
  brand: Brand
  phones: Phone[]
}

export function BrandPhonesClient({ brand, phones }: Props) {
  const categories = useMemo(() => Array.from(new Set(phones.map((p) => p.category))), [phones])
  const seriesOptions = useMemo(() => {
    if (brand.id === "xiaomi") {
      return ["Xiaomi / Mi Series", "Redmi Series", "POCO Series"]
    }
    const s = new Set<string>()
    for (const p of phones) s.add(getSeries(brand.name, p.name))
    return Array.from(s)
  }, [brand.id, brand.name, phones])

  const [category, setCategory] = useState<string>("all")
  const [series, setSeries] = useState<string>("all")
  const [sort, setSort] = useState<string>("newest")

  const visible = useMemo(() => {
    let list = phones.map((p) => ({ ...p, __date: Date.parse(p.releaseDate || "1970-01-01") || 0 }))
    if (category !== "all") list = list.filter((p) => p.category === category)
    if (series !== "all") {
      if (brand.id === "xiaomi") {
        const labelByBrand: Record<string, string> = {
          Xiaomi: "Xiaomi / Mi Series",
          Redmi: "Redmi Series",
          POCO: "POCO Series",
        }
        list = list.filter((p) => labelByBrand[p.brand] === series)
      } else {
        list = list.filter((p) => getSeries(brand.name, p.name) === series)
      }
    }

    switch (sort) {
      case "price-low":
        list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
        break
      case "price-high":
        list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
        break
      case "rating":
        list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        break
      default:
        // newest
        list.sort((a, b) => (b.__date as number) - (a.__date as number))
    }
    return list
  }, [phones, category, series, sort, brand.name])

  return (
    <>
      {/* Filters */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">All {brand.name} Phones</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <Select value={series} onValueChange={setSeries}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Series" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Series</SelectItem>
              {seriesOptions.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Phone Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {visible.map((phone) => (
          <Card key={phone.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted">
              <img src={phone.image || "/placeholder.svg"} alt={phone.name} className="w-full h-full object-cover" />
              {phone.originalPrice && <Badge className="absolute top-4 left-4 bg-destructive">Sale</Badge>}
              <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                <Badge className="capitalize" variant="secondary">
                  {phone.category}
                </Badge>
                <Badge variant="outline">
                  {brand.id === "xiaomi"
                    ? (phone.brand === "Xiaomi"
                        ? "Xiaomi / Mi Series"
                        : phone.brand === "Redmi"
                        ? "Redmi Series"
                        : phone.brand === "POCO"
                        ? "POCO Series"
                        : getSeries(brand.name, phone.name))
                    : getSeries(brand.name, phone.name)}
                </Badge>
              </div>
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{phone.name}</CardTitle>
                  <CardDescription className="text-sm">{phone.brand}</CardDescription>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">${phone.price}</div>
                  {phone.originalPrice && (
                    <div className="text-sm text-muted-foreground line-through">${phone.originalPrice}</div>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{phone.rating}</span>
                  <span className="text-sm text-muted-foreground">({phone.reviewCount})</span>
                </div>
                <Badge
                  variant={phone.availability === "available" ? "default" : "secondary"}
                  className={phone.availability === "available" ? "bg-green-500" : ""}
                >
                  {phone.availability === "available"
                    ? "In Stock"
                    : phone.availability === "coming-soon"
                    ? "Coming Soon"
                    : "Discontinued"}
                </Badge>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div>
                  {phone.specifications.display.size} {phone.specifications.display.type}
                </div>
                <div>{phone.specifications.processor.chipset}</div>
                <div>{(phone.specifications.camera.rear || "—").split(" + ")[0]} Camera</div>
              </div>
              <Button className="w-full" asChild>
                <Link href={`/phones/${phone.id}`}>View Details</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No phones found for this selection.</p>
        </div>
      )}
    </>
  )
}
