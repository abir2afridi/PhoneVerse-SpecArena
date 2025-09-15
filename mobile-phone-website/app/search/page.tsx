"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star, Filter, X, Grid3X3, List, Search } from "lucide-react"
import { phones, brands } from "@/lib/mock-data"
import type { Phone } from "@/lib/types"
import Link from "next/link"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const query = searchParams.get("q") || ""
    setSearchQuery(query)
  }, [searchParams])

  const categories = [...new Set(phones.map((p) => p.category))]
  const maxPrice = Math.max(...phones.map((p) => p.price))

  const filteredPhones = useMemo(() => {
    const filtered = phones.filter((phone) => {
      const matchesSearch =
        phone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phone.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phone.specifications.processor.chipset.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(phone.brand)
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(phone.category)
      const matchesPrice = phone.price >= priceRange[0] && phone.price <= priceRange[1]
      const matchesRating = phone.rating >= minRating

      return matchesSearch && matchesBrand && matchesCategory && matchesPrice && matchesRating
    })

    // Sort results
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      default: // newest
        filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
    }

    return filtered
  }, [searchQuery, selectedBrands, selectedCategories, priceRange, minRating, sortBy])

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const clearFilters = () => {
    setSelectedBrands([])
    setSelectedCategories([])
    setPriceRange([0, maxPrice])
    setMinRating(0)
  }

  const activeFiltersCount =
    selectedBrands.length +
    selectedCategories.length +
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0) +
    (minRating > 0 ? 1 : 0)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Search Phones</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search phones, brands, or specifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:hidden">
              <Filter className="h-4 w-4 mr-2" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? "block" : "hidden lg:block"}`}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Filters</CardTitle>
                  {activeFiltersCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      Clear All
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Brand Filter */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Brand</Label>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <div key={brand.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={brand.id}
                          checked={selectedBrands.includes(brand.name)}
                          onCheckedChange={() => toggleBrand(brand.name)}
                        />
                        <Label htmlFor={brand.id} className="text-sm cursor-pointer">
                          {brand.name} ({phones.filter((p) => p.brand === brand.name).length})
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Category Filter */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Category</Label>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <Label htmlFor={category} className="text-sm cursor-pointer capitalize">
                          {category} ({phones.filter((p) => p.category === category).length})
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={maxPrice}
                    step={50}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>$0</span>
                    <span>${maxPrice}</span>
                  </div>
                </div>

                <Separator />

                {/* Rating Filter */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Minimum Rating</Label>
                  <Select value={minRating.toString()} onValueChange={(value) => setMinRating(Number(value))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Any Rating</SelectItem>
                      <SelectItem value="3">3+ Stars</SelectItem>
                      <SelectItem value="4">4+ Stars</SelectItem>
                      <SelectItem value="4.5">4.5+ Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">
                  {filteredPhones.length} {filteredPhones.length === 1 ? "phone" : "phones"} found
                </h2>
                {searchQuery && <p className="text-muted-foreground">Results for "{searchQuery}"</p>}
              </div>
              <div className="flex items-center space-x-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedBrands.map((brand) => (
                  <Badge key={brand} variant="secondary" className="cursor-pointer">
                    {brand}
                    <X className="h-3 w-3 ml-1" onClick={() => toggleBrand(brand)} />
                  </Badge>
                ))}
                {selectedCategories.map((category) => (
                  <Badge key={category} variant="secondary" className="cursor-pointer capitalize">
                    {category}
                    <X className="h-3 w-3 ml-1" onClick={() => toggleCategory(category)} />
                  </Badge>
                ))}
                {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                  <Badge variant="secondary" className="cursor-pointer">
                    ${priceRange[0]} - ${priceRange[1]}
                    <X className="h-3 w-3 ml-1" onClick={() => setPriceRange([0, maxPrice])} />
                  </Badge>
                )}
                {minRating > 0 && (
                  <Badge variant="secondary" className="cursor-pointer">
                    {minRating}+ Stars
                    <X className="h-3 w-3 ml-1" onClick={() => setMinRating(0)} />
                  </Badge>
                )}
              </div>
            )}

            {/* Results Grid/List */}
            {filteredPhones.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No phones found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your search criteria or filters</p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPhones.map((phone) => (
                  <PhoneCard key={phone.id} phone={phone} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPhones.map((phone) => (
                  <PhoneListItem key={phone.id} phone={phone} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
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
  )
}

function PhoneListItem({ phone }: { phone: Phone }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex">
        <div className="w-48 aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted flex-shrink-0">
          <img src={phone.image || "/placeholder.svg"} alt={phone.name} className="w-full h-full object-cover" />
          {phone.originalPrice && <Badge className="absolute top-2 left-2 bg-destructive text-xs">Sale</Badge>}
        </div>
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold">{phone.name}</h3>
              <p className="text-muted-foreground">{phone.brand}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{phone.rating}</span>
                  <span className="text-sm text-muted-foreground">({phone.reviewCount} reviews)</span>
                </div>
                <Badge variant="secondary" className="capitalize">
                  {phone.category}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">${phone.price}</div>
              {phone.originalPrice && (
                <div className="text-sm text-muted-foreground line-through">${phone.originalPrice}</div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="text-muted-foreground">Display:</span> {phone.specifications.display.size}{" "}
              {phone.specifications.display.type}
            </div>
            <div>
              <span className="text-muted-foreground">Processor:</span> {phone.specifications.processor.chipset}
            </div>
            <div>
              <span className="text-muted-foreground">Camera:</span> {phone.specifications.camera.rear.split(" + ")[0]}
            </div>
            <div>
              <span className="text-muted-foreground">Battery:</span> {phone.specifications.battery.capacity}
            </div>
          </div>

          <div className="flex items-center justify-between">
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
            <Button asChild>
              <Link href={`/phones/${phone.id}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
