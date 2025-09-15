"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Star, Heart, Bell, Trash2, ShoppingCart } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { phones } from "@/lib/mock-data"
import Link from "next/link"

export default function FavoritesPage() {
  const { user, removeFromFavorites, removePriceAlert } = useAuth()
  const [favoritePhones, setFavoritePhones] = useState(phones.filter((phone) => user?.favorites.includes(phone.id)))

  useEffect(() => {
    if (user) {
      setFavoritePhones(phones.filter((phone) => user.favorites.includes(phone.id)))
    }
  }, [user])

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h1 className="text-2xl font-bold mb-2">Sign in to view favorites</h1>
            <p className="text-muted-foreground mb-6">
              Create an account to save your favorite phones and get price alerts
            </p>
            <div className="space-x-4">
              <Button asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/register">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Favorites</h1>
          <p className="text-muted-foreground">Phones you've saved and price alerts you've set</p>
        </div>

        {/* Favorite Phones */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Favorite Phones ({favoritePhones.length})</h2>

          {favoritePhones.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No favorites yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start browsing phones and click the heart icon to add them to your favorites
                </p>
                <Button asChild>
                  <Link href="/phones">Browse Phones</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoritePhones.map((phone) => (
                <Card key={phone.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted">
                    <img
                      src={phone.image || "/placeholder.svg"}
                      alt={phone.name}
                      className="w-full h-full object-cover"
                    />
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute top-4 right-4"
                      onClick={() => removeFromFavorites(phone.id)}
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </Button>
                    {phone.originalPrice && <Badge className="absolute top-4 left-4 bg-destructive">Sale</Badge>}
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
                      <Badge variant="secondary" className="capitalize">
                        {phone.category}
                      </Badge>
                    </div>
                    <div className="space-y-2 mb-4">
                      <Button className="w-full" asChild>
                        <Link href={`/phones/${phone.id}`}>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Price Alerts */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Price Alerts ({user.priceAlerts.length})</h2>

          {user.priceAlerts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No price alerts set</h3>
                <p className="text-muted-foreground mb-4">
                  Set price alerts on phone detail pages to get notified when prices drop
                </p>
                <Button asChild>
                  <Link href="/phones">Browse Phones</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {user.priceAlerts.map((alert) => {
                const phone = phones.find((p) => p.id === alert.phoneId)
                if (!phone) return null

                const isPriceReached = phone.price <= alert.targetPrice

                return (
                  <Card key={alert.phoneId}>
                    <CardContent className="flex items-center justify-between p-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src={phone.image || "/placeholder.svg"}
                          alt={phone.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <h3 className="font-semibold">{phone.name}</h3>
                          <p className="text-sm text-muted-foreground">{phone.brand}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm">Current: ${phone.price}</span>
                            <span className="text-sm text-muted-foreground">→</span>
                            <span className="text-sm">Target: ${alert.targetPrice}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {isPriceReached && (
                          <Alert className="w-auto">
                            <AlertDescription className="text-sm">Price reached!</AlertDescription>
                          </Alert>
                        )}
                        <Button variant="outline" size="sm" onClick={() => removePriceAlert(alert.phoneId)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
