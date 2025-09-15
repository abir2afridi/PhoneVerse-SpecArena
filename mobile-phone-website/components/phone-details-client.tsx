"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Star,
  Heart,
  Share2,
  ShoppingCart,
  Camera,
  Battery,
  Cpu,
  Monitor,
  Bell,
  ArrowRight,
  ChevronRight,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import type { Phone } from "@/lib/types"
import Link from "next/link"

interface PhoneDetailsClientProps {
  phone: Phone
  relatedPhones: Phone[]
}

export function PhoneDetailsClient({ phone, relatedPhones }: PhoneDetailsClientProps) {
  const { user, addToFavorites, removeFromFavorites, isFavorite, addPriceAlert } = useAuth()
  const [targetPrice, setTargetPrice] = useState("")
  const [showPriceAlert, setShowPriceAlert] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const handleFavoriteToggle = () => {
    if (!user) {
      window.location.href = "/login"
      return
    }

    if (isFavorite(phone.id)) {
      removeFromFavorites(phone.id)
    } else {
      addToFavorites(phone.id)
    }
  }

  const handlePriceAlert = () => {
    if (!user) {
      window.location.href = "/login"
      return
    }

    const price = Number.parseFloat(targetPrice)
    if (price > 0 && price < phone.price) {
      addPriceAlert(phone.id, price)
      setShowPriceAlert(false)
      setTargetPrice("")
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8 animate-fade-in-up">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/phones" className="hover:text-primary transition-colors">
          Phones
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/brands/${phone.brand.toLowerCase()}`} className="hover:text-primary transition-colors">
          {phone.brand}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground font-medium">{phone.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Phone Images */}
        <div className="space-y-6 animate-fade-in-up">
          <div className="aspect-[3/4] bg-gradient-to-br from-muted/30 to-muted/60 rounded-2xl overflow-hidden hover-glow">
            <img
              src={phone.images[selectedImageIndex] || phone.image || "/placeholder.svg"}
              alt={phone.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {phone.images.map((image, index) => (
              <div
                key={index}
                className={`aspect-square bg-muted/50 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedImageIndex === index
                    ? "ring-2 ring-primary ring-offset-2"
                    : "hover:ring-1 hover:ring-primary/50"
                }`}
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${phone.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Phone Info */}
        <div className="space-y-8 animate-fade-in-up-delay-1">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {phone.brand}
              </Badge>
              <Badge variant="outline">{phone.category}</Badge>
              {phone.availability === "available" && <Badge className="bg-green-500 animate-pulse">In Stock</Badge>}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              {phone.name}
            </h1>
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.floor(phone.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-lg">{phone.rating}</span>
                <span className="text-muted-foreground">({phone.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <div className="flex items-baseline space-x-4">
            <span className="text-4xl md:text-5xl font-bold text-primary">${phone.price}</span>
            {phone.originalPrice && (
              <>
                <span className="text-2xl text-muted-foreground line-through">${phone.originalPrice}</span>
                <Badge className="bg-destructive text-lg px-3 py-1 animate-pulse">
                  Save ${phone.originalPrice - phone.price}
                </Badge>
              </>
            )}
          </div>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Monitor className="h-5 w-5 text-primary" />
                <span>Key Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Monitor className="h-4 w-4 text-primary" />
                    <span className="font-medium">Display</span>
                  </div>
                  <span className="text-right">
                    {phone.specifications.display.size} {phone.specifications.display.type}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Cpu className="h-4 w-4 text-primary" />
                    <span className="font-medium">Processor</span>
                  </div>
                  <span className="text-right">{phone.specifications.processor.chipset}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Camera className="h-4 w-4 text-primary" />
                    <span className="font-medium">Camera</span>
                  </div>
                  <span className="text-right">{phone.specifications.camera.rear.split(" + ")[0]}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Battery className="h-4 w-4 text-primary" />
                    <span className="font-medium">Battery</span>
                  </div>
                  <span className="text-right">{phone.specifications.battery.capacity}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button size="lg" className="flex-1 hover-glow group text-lg py-6">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Buy Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant={isFavorite(phone.id) ? "default" : "outline"}
              onClick={handleFavoriteToggle}
              className="hover-glow py-6"
            >
              <Heart className={`h-5 w-5 ${isFavorite(phone.id) ? "fill-current" : ""}`} />
            </Button>
            <Button size="lg" variant="outline" className="hover-glow py-6 bg-transparent">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Price Alert */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="pt-6">
              <Button
                variant="outline"
                onClick={() => setShowPriceAlert(!showPriceAlert)}
                className="w-full hover-glow group"
              >
                <Bell className="h-4 w-4 mr-2" />
                Set Price Alert
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              {showPriceAlert && (
                <div className="space-y-4 mt-6 animate-fade-in-up">
                  <div>
                    <Label htmlFor="targetPrice" className="text-base font-medium">
                      Target Price (must be less than ${phone.price})
                    </Label>
                    <Input
                      id="targetPrice"
                      type="number"
                      placeholder="Enter target price"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      max={phone.price - 1}
                      className="mt-2 bg-background/50 backdrop-blur-sm"
                    />
                  </div>
                  {!user && (
                    <Alert className="bg-muted/50 backdrop-blur-sm border-border/50">
                      <AlertDescription>You need to sign in to set price alerts.</AlertDescription>
                    </Alert>
                  )}
                  <Button
                    onClick={handlePriceAlert}
                    disabled={!user || !targetPrice || Number.parseFloat(targetPrice) >= phone.price}
                    className="hover-glow"
                  >
                    Set Alert
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Available Colors</h3>
            <div className="flex space-x-3">
              {phone.specifications.design.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-12 h-12 rounded-full border-2 border-muted cursor-pointer hover:border-primary hover:scale-110 transition-all duration-300 hover-glow"
                  style={{
                    backgroundColor: color.toLowerCase().includes("black")
                      ? "#000"
                      : color.toLowerCase().includes("white")
                        ? "#fff"
                        : color.toLowerCase().includes("blue")
                          ? "#3b82f6"
                          : color.toLowerCase().includes("titanium")
                            ? "#9ca3af"
                            : "#6b7280",
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="specifications" className="mb-16 animate-fade-in-up-delay-2">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50 backdrop-blur-sm">
          <TabsTrigger value="specifications" className="hover-glow">
            Specifications
          </TabsTrigger>
          <TabsTrigger value="features" className="hover-glow">
            Features
          </TabsTrigger>
          <TabsTrigger value="reviews" className="hover-glow">
            Reviews
          </TabsTrigger>
          <TabsTrigger value="compare" className="hover-glow">
            Compare
          </TabsTrigger>
        </TabsList>

        <TabsContent value="specifications" className="mt-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Monitor,
                title: "Display",
                specs: [
                  { label: "Size", value: phone.specifications.display.size },
                  { label: "Resolution", value: phone.specifications.display.resolution },
                  { label: "Type", value: phone.specifications.display.type },
                  ...(phone.specifications.display.refreshRate
                    ? [{ label: "Refresh Rate", value: phone.specifications.display.refreshRate }]
                    : []),
                ],
              },
              {
                icon: Cpu,
                title: "Performance",
                specs: [
                  { label: "Chipset", value: phone.specifications.processor.chipset },
                  { label: "CPU", value: phone.specifications.processor.cpu },
                  { label: "GPU", value: phone.specifications.processor.gpu },
                  { label: "RAM", value: phone.specifications.memory.ram.join(", ") },
                ],
              },
              {
                icon: Camera,
                title: "Camera",
                specs: [
                  { label: "Rear Camera", value: phone.specifications.camera.rear },
                  { label: "Front Camera", value: phone.specifications.camera.front },
                ],
              },
              {
                icon: Battery,
                title: "Battery & Connectivity",
                specs: [
                  { label: "Battery", value: phone.specifications.battery.capacity },
                  { label: "Charging", value: phone.specifications.battery.charging },
                  { label: "Network", value: phone.specifications.connectivity.network.join(", ") },
                  { label: "Wi-Fi", value: phone.specifications.connectivity.wifi },
                ],
              },
            ].map((section, index) => (
              <Card
                key={section.title}
                className={`card-hover bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in-up-delay-${index + 1}`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center shadow-sm rounded-full">
                      <section.icon className="h-5 w-5 text-secondary-foreground" />
                    </div>
                    <span>{section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.specs.map((spec, specIndex) => (
                    <div key={specIndex} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-muted-foreground font-medium">{spec.label}</span>
                      <span className="text-right font-semibold">{spec.value}</span>
                    </div>
                  ))}
                  {section.title === "Camera" && (
                    <div className="mt-4">
                      <span className="text-muted-foreground font-medium">Features</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {phone.specifications.camera.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="text-xs bg-primary/10 text-primary">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="features" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Pros</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {phone.pros.map((pro, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Cons</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {phone.cons.map((con, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {phone.features.map((feature, index) => (
                  <Badge key={index} variant="outline">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Reviews</CardTitle>
              <CardDescription>Based on {phone.reviewCount} reviews</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-6">
                <div className="text-4xl font-bold">{phone.rating}</div>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.floor(phone.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <div className="text-muted-foreground">out of 5 stars</div>
              </div>
              <p className="text-muted-foreground">
                Detailed reviews and ratings will be displayed here. Users can read comprehensive reviews from verified
                buyers and tech experts.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compare" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Compare with Similar Phones</CardTitle>
              <CardDescription>See how {phone.name} stacks up against the competition</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href={`/compare?phones=${phone.id}`}>Start Comparison</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Phones */}
      {relatedPhones.length > 0 && (
        <section className="animate-fade-in-up-delay-3">
          <h2 className="text-3xl font-bold mb-8">More from {phone.brand}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPhones.map((relatedPhone, index) => (
              <Card
                key={relatedPhone.id}
                className={`overflow-hidden card-hover bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in-up-delay-${index + 1}`}
              >
                <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/30 to-muted/60 overflow-hidden">
                  <img
                    src={relatedPhone.image || "/placeholder.svg"}
                    alt={relatedPhone.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{relatedPhone.name}</CardTitle>
                  <CardDescription className="flex items-center justify-between text-base">
                    <span className="font-bold text-primary">${relatedPhone.price}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{relatedPhone.rating}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full hover-glow group" asChild>
                    <Link href={`/phones/${relatedPhone.id}`}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
