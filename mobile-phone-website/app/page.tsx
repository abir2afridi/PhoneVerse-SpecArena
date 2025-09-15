import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, TrendingUp, Zap, Shield, Award, ArrowRight, Sparkles } from "lucide-react"
import { phones, brands, blogPosts } from "@/lib/mock-data"
import Link from "next/link"

export default function HomePage() {
  const featuredPhones = phones.slice(0, 3)
  const latestPosts = blogPosts.slice(0, 2)

  return (
    <div className="min-h-screen bg-background bg-pattern">
      <Header />

      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-animated opacity-60"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="container mx-auto text-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Discover the Latest Mobile Technology
            </div>
            <h1 className="text-5xl text-balance mb-6 bg-gradient-to-r from-foreground via-primary to-purple-600 bg-clip-text text-transparent md:text-8xl font-thin">
              Find Your Perfect
              <span className="block">Mobile Phone</span>
            </h1>
          </div>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto mb-10 animate-fade-in-up-delay-1 font-extralight md:text-lg">
            Compare specs, read reviews, and discover the latest smartphones from top brands. Make informed decisions
            with our comprehensive mobile phone database.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-2">
            <Button size="lg" className="text-lg px-8 py-4 hover-glow group">
              Browse Phones
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 bg-background/50 backdrop-blur-sm hover-glow"
            >
              Compare Models
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-6 md:text-7xl">Why Choose MobilePhones?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Your trusted source for mobile phone information and comparisons
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: "Latest Specs",
                desc: "Up-to-date specifications and features for all major smartphone models",
                delay: "delay-1",
              },
              {
                icon: TrendingUp,
                title: "Price Tracking",
                desc: "Monitor price changes and get alerts when your favorite phones go on sale",
                delay: "delay-2",
              },
              {
                icon: Shield,
                title: "Expert Reviews",
                desc: "In-depth reviews and analysis from mobile technology experts",
                delay: "delay-3",
              },
              {
                icon: Award,
                title: "Smart Compare",
                desc: "Side-by-side comparisons to help you choose the perfect device",
                delay: "delay-4",
              },
            ].map((feature, index) => (
              <Card
                key={feature.title}
                className={`text-center card-hover backdrop-blur-sm border-border/50 animate-fade-in-up-delay- bg-muted-foreground${index + 1}`}
              >
                <CardHeader className="text-center card-hover backdrop-blur-sm border-border/50 animate-fade-in-up-delay-">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 hover-glow">
                    {feature.icon && <feature.icon className="h-8 w-8 text-primary" />}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Phones */}
      <section className="py-20 px-4 bg-muted/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-12 animate-fade-in-up">
            <div>
              <h2 className="text-4xl font-bold mb-3">Featured Phones</h2>
              <p className="text-muted-foreground text-lg">Top-rated smartphones this month</p>
            </div>
            <Button variant="outline" asChild className="hover-glow bg-transparent">
              <Link href="/phones">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPhones.map((phone, index) => (
              <Card
                key={phone.id}
                className={`overflow-hidden card-hover bg-card/80 backdrop-blur-sm animate-fade-in-up-delay-${index + 1}`}
              >
                <div className="aspect-[3/4] relative bg-gradient-to-br from-muted/50 to-muted overflow-hidden">
                  <img
                    src={phone.image || "/placeholder.svg"}
                    alt={phone.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {phone.originalPrice && (
                    <Badge className="absolute top-4 left-4 bg-destructive animate-pulse">Sale</Badge>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{phone.name}</CardTitle>
                      <CardDescription className="text-base">{phone.brand}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl text-primary">${phone.price}</div>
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
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {phone.category}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center justify-between">
                      <span>Display:</span>
                      <span>
                        {phone.specifications.display.size} {phone.specifications.display.type}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Processor:</span>
                      <span>{phone.specifications.processor.chipset}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Camera:</span>
                      <span>{phone.specifications.camera.rear.split(" + ")[0]}</span>
                    </div>
                  </div>
                  <Button className="w-full hover-glow group" asChild>
                    <Link href={`/phones/${phone.id}`}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Brands */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="mb-6 text-primary w-auto h-auto font-thin text-8xl">Popular Brands</h2>
            <p className="text-muted-foreground text-xl">Explore phones from the world's leading manufacturers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {brands.map((brand, index) => (
              <Link key={brand.id} href={`/brands/${brand.id}`}>
                <Card
                  className={`text-center card-hover bg-card/50 backdrop-blur-sm border-border/50 cursor-pointer animate-fade-in-up-delay- text-card${index + 1}`}
                >
                  <CardHeader className="pb-6">
                    <div className="mx-auto w-20 h-20 mb-6 p-4 bg-gradient-to-br from-primary/10 to-purple-500/10 hover-glow border-background border-0 rounded-md shadow-sm">
                      <img
                        src={brand.logo || "/placeholder.svg"}
                        alt={brand.name}
                        className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardTitle className="text-xl">{brand.name}</CardTitle>
                    <CardDescription className="text-base">{brand.phoneCount} models</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 px-4 bg-muted/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-12 animate-fade-in-up">
            <div>
              <h2 className="text-4xl font-bold mb-3">Latest News & Reviews</h2>
              <p className="text-muted-foreground text-lg">Stay updated with mobile technology</p>
            </div>
            <Button variant="outline" asChild className="hover-glow bg-transparent">
              <Link href="/blog">
                View All Posts
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {latestPosts.map((post, index) => (
              <Card
                key={post.id}
                className={`overflow-hidden card-hover bg-card/80 backdrop-blur-sm animate-fade-in-up-delay-${index + 1}`}
              >
                <div className="aspect-[16/9] relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <Badge className="absolute top-4 left-4 capitalize bg-primary/90 backdrop-blur-sm">
                    {post.category}
                  </Badge>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-balance hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-pretty text-base leading-relaxed">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                    <span>By {post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                  <Button className="w-full hover-glow group bg-transparent" variant="outline" asChild>
                    <Link href={`/blog/${post.id}`}>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 backdrop-blur-sm border-t py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">MP</span>
                </div>
                <span className="font-bold text-2xl">MobilePhones</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Your trusted source for mobile phone reviews, comparisons, and the latest tech news.
              </p>
            </div>
            <div className="animate-fade-in-up-delay-1">
              <h3 className="font-semibold text-lg mb-6">Browse</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/phones" className="hover:text-primary transition-colors">
                    All Phones
                  </Link>
                </li>
                <li>
                  <Link href="/brands" className="hover:text-primary transition-colors">
                    Brands
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-primary transition-colors">
                    Compare
                  </Link>
                </li>
                <li>
                  <Link href="/deals" className="hover:text-primary transition-colors">
                    Deals
                  </Link>
                </li>
              </ul>
            </div>
            <div className="animate-fade-in-up-delay-2">
              <h3 className="font-semibold text-lg mb-6">Resources</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/blog" className="hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-primary transition-colors">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-primary transition-colors">
                    Buying Guides
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="hover:text-primary transition-colors">
                    News
                  </Link>
                </li>
              </ul>
            </div>
            <div className="animate-fade-in-up-delay-3">
              <h3 className="font-semibold text-lg mb-6">Support</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-primary transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-primary transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-muted-foreground animate-fade-in-up">
            <p>&copy; 2024 MobilePhones. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
