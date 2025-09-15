"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Star, Filter } from "lucide-react"
import { phones, brands } from "@/lib/mock-data"
import Link from "next/link"

export default function PhonesPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState("newest")

  const categories = [...new Set(phones.map((p) => p.category))]

  const filteredPhones = phones
    .filter((phone) => {
      const matchesBrand = selectedBrand === "all" || phone.brand.toLowerCase() === selectedBrand
      const matchesCategory = selectedCategory === "all" || phone.category === selectedCategory
      return matchesBrand && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "name":
          return a.name.localeCompare(b.name)
        default: // newest
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      }
    })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">All Phones</h1>
          <p className="text-muted-foreground">Discover the latest smartphones from top brands</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="All Brands" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.name.toLowerCase()}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" asChild className="md:ml-auto bg-transparent">
            <Link href="/search">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Search
            </Link>
          </Button>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredPhones.length} of {phones.length} phones
          </p>
        </div>

        {/* Phone Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPhones.map((phone) => (
            <Card key={phone.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted">
                <img src={phone.image || "/placeholder.svg"} alt={phone.name} className="w-full h-full object-cover" />
                {phone.originalPrice && <Badge className="absolute top-4 left-4 bg-destructive">Sale</Badge>}
                <Badge className="absolute top-4 right-4 capitalize" variant="secondary">
                  {phone.category}
                </Badge>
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
                  <div>{phone.specifications.camera.rear.split(" + ")[0]} Camera</div>
                </div>
                <Button className="w-full" asChild>
                  <Link href={`/phones/${phone.id}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPhones.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No phones found matching your criteria.</p>
            <Button
              onClick={() => {
                setSelectedBrand("all")
                setSelectedCategory("all")
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
