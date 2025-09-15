import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { phones } from "@/lib/mock-data"
import Link from "next/link"
import { Star, Timer } from "lucide-react"

export default function DealsPage() {
  const dealsPhones = phones.filter((phone) => phone.originalPrice)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-br from-destructive/5 via-background to-orange-500/5">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4">Best Phone Deals</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-8">
            Save big on the latest smartphones with our curated deals and discounts
          </p>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dealsPhones.map((phone) => {
              const discount = phone.originalPrice
                ? Math.round(((phone.originalPrice - phone.price) / phone.originalPrice) * 100)
                : 0

              return (
                <Card key={phone.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted">
                    <img
                      src={phone.image || "/placeholder.svg"}
                      alt={phone.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <Badge className="bg-destructive">{discount}% OFF</Badge>
                      <Badge variant="secondary" className="bg-orange-500 text-white">
                        <Timer className="h-3 w-3 mr-1" />
                        Limited Time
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
                        <div className="font-bold text-lg text-destructive">${phone.price}</div>
                        {phone.originalPrice && (
                          <div className="text-sm text-muted-foreground line-through">${phone.originalPrice}</div>
                        )}
                        <div className="text-xs text-green-600 font-medium">
                          Save ${phone.originalPrice! - phone.price}
                        </div>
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
                      <Badge variant="secondary">{phone.category}</Badge>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div>
                        {phone.specifications.display.size} {phone.specifications.display.type}
                      </div>
                      <div>{phone.specifications.processor.chipset}</div>
                      <div>{phone.specifications.camera.rear.split(" + ")[0]} Camera</div>
                    </div>
                    <Button className="w-full bg-destructive hover:bg-destructive/90" asChild>
                      <Link href={`/phones/${phone.id}`}>Get Deal</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
