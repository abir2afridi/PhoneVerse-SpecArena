"use client"

import { useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { X, Plus, Star, Monitor, Cpu, Camera, Battery, Smartphone, Check } from "lucide-react"
import { phones, brands } from "@/lib/mock-data"
import type { Phone } from "@/lib/types"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ComparePage() {
  const searchParams = useSearchParams()
  const [selectedPhones, setSelectedPhones] = useState<Phone[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [configByPhone, setConfigByPhone] = useState<Record<string, { ramIndex: number; storageIndex: number }>>({})
  const [priceInputs, setPriceInputs] = useState<Record<string, string>>({})
  const [currency, setCurrency] = useState<string>("USD")
  const [usage, setUsage] = useState<"balanced" | "gaming" | "camera" | "media" | "battery">("balanced")
  const [valueResult, setValueResult] = useState<
    | {
        v0: number
        v1: number
        label0: string
        label1: string
        betterText: string
        deltaText: string
      }
    | null
  >(null)

  // Fixed left panel alignment helper
  const leftColRef = useRef<HTMLDivElement | null>(null)
  const [leftOffset, setLeftOffset] = useState<number>(0)
  const [leftColWidth, setLeftColWidth] = useState<number>(0)

  useEffect(() => {
    const updateLeft = () => {
      if (!leftColRef.current) return
      const rect = leftColRef.current.getBoundingClientRect()
      // account for horizontal scroll if any
      setLeftOffset(rect.left + window.scrollX)
      setLeftColWidth(rect.width)
    }
    updateLeft()
    window.addEventListener("resize", updateLeft)
    return () => window.removeEventListener("resize", updateLeft)
  }, [])

  const [votes, setVotes] = useState<{ a: number; b: number }>({ a: 0, b: 0 })

  // Simple conclusion generator based on category comparisons
  const buildConclusionText = () => {
    if (selectedPhones.length !== 2) return ""
    const [A, B] = selectedPhones
    const aGamingBattery = (scoreGaming(A) + scoreBattery(A)) / 2
    const bGamingBattery = (scoreGaming(B) + scoreBattery(B)) / 2
    const aCamConn = (scoreCamera(A) + scoreConnectivity(A)) / 2
    const bCamConn = (scoreCamera(B) + scoreConnectivity(B)) / 2
    if (aGamingBattery > bGamingBattery && bCamConn >= aCamConn) {
      return `If gaming and battery life are more important to you, then choose the ${A.name}. But if the camera, connectivity, and software are more of a priority – go for the ${B.name}.`
    }
    if (bGamingBattery > aGamingBattery && aCamConn >= bCamConn) {
      return `If gaming and battery life are more important to you, then choose the ${B.name}. But if the camera, connectivity, and software are more of a priority – go for the ${A.name}.`
    }
    // Fallback based on overall score
    const aOverall = overallScore(A)
    const bOverall = overallScore(B)
    const best = aOverall >= bOverall ? A : B
    const alt = best.id === A.id ? B : A
    return `Overall, ${best.name} edges ahead slightly. However, if you prioritize camera and connectivity, consider the ${alt.name}.`
  }

  const ipRating = (p: Phone) => {
    const str = (p.features || []).join(" ")
    const m = str.match(/IP(\d{2})/i)
    return m ? `IP${m[1]}` : "—"
  }

  const yesNo = (cond?: boolean) => (cond ? "Yes" : cond === false ? "No" : "-")

  const row = (label: string, a: string | number | null | undefined, b: string | number | null | undefined) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-2 border-b">
      <div className="font-medium text-sm">{label}</div>
      <div className="text-sm">{a ?? "-"}</div>
      <div className="text-sm">{b ?? "-"}</div>
    </div>
  )

  function renderTwoPhoneSpecs() {
    if (selectedPhones.length !== 2) return null
    const [A, B] = selectedPhones

    const ppi = (p: Phone) => {
      const res = p.specifications.display.resolution
      const m = res.match(/(\d+)\s*[×x]\s*(\d+)/)
      const w = m ? parseNumber(m[1]) : 0
      const h = m ? parseNumber(m[2]) : 0
      const inches = getInches(p.specifications.display.size) || 0
      if (!w || !h || !inches) return "N/A"
      const diag = Math.sqrt(w * w + h * h)
      return `${Math.round(diag / inches)} ppi`
    }

    return (
      <div className="space-y-6">
        <div>
          <h4 className="text-lg font-semibold mb-2">Display</h4>
          <div className="rounded-lg border">
            {row("Type", A.specifications.display.type, B.specifications.display.type)}
            {row("Size", A.specifications.display.size, B.specifications.display.size)}
            {row("Resolution", A.specifications.display.resolution, B.specifications.display.resolution)}
            {row("PPI", ppi(A), ppi(B))}
            {row(
              "Refresh rate",
              A.specifications.display.refreshRate || "-",
              B.specifications.display.refreshRate || "-",
            )}
            {row(
              "Adaptive refresh rate",
              /adaptive|ltpo/i.test(A.specifications.display.refreshRate || "") ? "Yes" : "-",
              /adaptive|ltpo/i.test(B.specifications.display.refreshRate || "") ? "Yes" : "-",
            )}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Design and build</h4>
          <div className="rounded-lg border">
            {row("Dimensions", A.specifications.design.dimensions, B.specifications.design.dimensions)}
            {row("Weight", A.specifications.design.weight, B.specifications.design.weight)}
            {row("Waterproof", ipRating(A), ipRating(B))}
            {row("Material", A.specifications.design.material, B.specifications.design.material)}
            {row("Colors", A.specifications.design.colors.join(", "), B.specifications.design.colors.join(", "))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Performance</h4>
          <div className="rounded-lg border">
            {row("Chipset", A.specifications.processor.chipset, B.specifications.processor.chipset)}
            {row("CPU", A.specifications.processor.cpu, B.specifications.processor.cpu)}
            {row("GPU", A.specifications.processor.gpu, B.specifications.processor.gpu)}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Memory</h4>
          <div className="rounded-lg border">
            {row("RAM (options)", A.specifications.memory.ram.join(", "), B.specifications.memory.ram.join(", "))}
            {row("Storage (options)", A.specifications.memory.storage.join(", "), B.specifications.memory.storage.join(", "))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Battery</h4>
          <div className="rounded-lg border">
            {row("Capacity", A.specifications.battery.capacity, B.specifications.battery.capacity)}
            {row("Charging", A.specifications.battery.charging, B.specifications.battery.charging)}
            {row("Wireless charging", yesNo(A.specifications.battery.wireless), yesNo(B.specifications.battery.wireless))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Main camera</h4>
          <div className="rounded-lg border">
            {row("Rear", A.specifications.camera.rear, B.specifications.camera.rear)}
            {row("Front", A.specifications.camera.front, B.specifications.camera.front)}
            {row("Features", A.specifications.camera.features.join(", "), B.specifications.camera.features.join(", "))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Connectivity</h4>
          <div className="rounded-lg border">
            {row("Network", A.specifications.connectivity.network.join(", "), B.specifications.connectivity.network.join(", "))}
            {row("Wi‑Fi", A.specifications.connectivity.wifi, B.specifications.connectivity.wifi)}
            {row("Bluetooth", A.specifications.connectivity.bluetooth, B.specifications.connectivity.bluetooth)}
            {row("NFC", yesNo(A.specifications.connectivity.nfc), yesNo(B.specifications.connectivity.nfc))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Software & other</h4>
          <div className="rounded-lg border">
            {row("OS", A.specifications.os, B.specifications.os)}
            {row("Category", A.category, B.category)}
            {row("Release date", A.releaseDate, B.releaseDate)}
            {row("Launch price (MSRP)", `$${A.price}`, `$${B.price}`)}
          </div>
        </div>
      </div>
    )
  }

  useEffect(() => {
    const phoneIds = searchParams.get("phones")?.split(",") || []
    const initialPhones = phoneIds
      .map((id) => phones.find((p) => p.id === id))
      .filter(Boolean) as Phone[]
    // Dedupe by id and limit to max 4 to keep layout stable
    const unique = Array.from(new Map(initialPhones.map((p) => [p.id, p])).values()).slice(0, 4)
    setSelectedPhones(unique)
    // Initialize config and price inputs for preselected phones
    setConfigByPhone((prev) => {
      const next = { ...prev }
      unique.forEach((p) => {
        if (!next[p.id]) next[p.id] = { ramIndex: 0, storageIndex: 0 }
      })
      return next
    })
    setPriceInputs((prev) => {
      const next = { ...prev }
      unique.forEach((p) => {
        if (!next[p.id]) next[p.id] = p.price.toString()
      })
      return next
    })
  }, [searchParams])

  const filteredPhones = phones.filter((phone) => {
    const matchesSearch =
      phone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phone.brand.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesBrand = selectedBrand === "all" || phone.brand.toLowerCase() === selectedBrand
    const notSelected = !selectedPhones.find((p) => p.id === phone.id)
    return matchesSearch && matchesBrand && notSelected
  })

  // Helpers: parsing numeric values from spec strings
  const parseNumber = (val?: string | number | null) => {
    if (val == null) return 0
    if (typeof val === "number") return val
    const num = Number(val.toString().replace(/[^0-9.]/g, ""))
    return Number.isFinite(num) ? num : 0
  }

  // Usage weighting for overall score
  const getWeights = (u: typeof usage) => {
    switch (u) {
      case "gaming":
        return { display: 0.15, camera: 0.1, performance: 0.35, gaming: 0.25, battery: 0.1, connectivity: 0.05 }
      case "camera":
        return { display: 0.15, camera: 0.35, performance: 0.2, gaming: 0.05, battery: 0.15, connectivity: 0.1 }
      case "media":
        return { display: 0.25, camera: 0.25, performance: 0.15, gaming: 0.05, battery: 0.2, connectivity: 0.1 }
      case "battery":
        return { display: 0.1, camera: 0.1, performance: 0.15, gaming: 0.05, battery: 0.5, connectivity: 0.1 }
      default:
        return { display: 0.2, camera: 0.2, performance: 0.2, gaming: 0.15, battery: 0.15, connectivity: 0.1 }
    }
  }

  const overallScore = (p: Phone) => {
    const w = getWeights(usage)
    const sd = scoreDisplay(p)
    const sc = scoreCamera(p)
    const sp = scorePerformance(p)
    const sg = scoreGaming(p)
    const sb = scoreBattery(p)
    const sn = scoreConnectivity(p)
    return (
      sd * w.display +
      sc * w.camera +
      sp * w.performance +
      sg * w.gaming +
      sb * w.battery +
      sn * w.connectivity
    )
  }

  function renderDetailedTable() {
    return (
      <div className="space-y-6">
        {/* Phone Headers */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 animate-fade-in-up">
          <div></div>
          {selectedPhones.map((phone, index) => (
            <div key={phone.id} className={`text-center animate-fade-in-up-delay-${index + 1}`}>
              <div className="relative mb-2 group">
                <img
                  src={phone.image || "/placeholder.svg"}
                  alt={phone.name}
                  className="w-full aspect-[3/4] object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 shadow-lg"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 hover-glow opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  onClick={() => removePhone(phone.id)}
               >
                  <X className="h-3 w-3" />
                </Button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="font-semibold text-sm gradient-text">{phone.name}</h3>
              <p className="text-xs text-muted-foreground">{phone.brand}</p>
              <div className="flex items-center justify-center space-x-1 mt-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">{phone.rating}</span>
              </div>
            </div>
          ))}
          {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
            <div key={`empty-header-${index}`} className="text-center animate-fade-in-up-delay-3">
              <div className="w-full aspect-[3/4] bg-muted/50 rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/20 hover:border-primary/30 transition-colors duration-300">
                <Plus className="h-8 w-8 text-muted-foreground/50" />
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Comparison Rows */}
        <div className="space-y-0">
          {/* Price - lower is better */}
          <NumericComparisonRow
            label="Price"
            getValue={(phone) => phone.price}
            format={(v) => `$${v}`}
            higherIsBetter={false}
            getLabel={(p) => `$${p.price}`}
          />

          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Display</h4>
          </div>
          <NumericComparisonRow
            label="Screen Size"
            getValue={(phone) => getInches(phone.specifications.display.size)}
            format={(v) => `${v}\"`}
            icon={Monitor}
            getLabel={(p) => p.specifications.display.size}
          />
          <ComparisonRow label="Resolution" getValue={(phone) => phone.specifications.display.resolution} />
          <ComparisonRow label="Display Type" getValue={(phone) => phone.specifications.display.type} />
          <NumericComparisonRow
            label="Refresh Rate"
            getValue={(phone) => getHz(phone.specifications.display.refreshRate)}
            format={(v) => (v ? `${v}Hz` : "N/A")}
            getLabel={(p) => p.specifications.display.refreshRate || "N/A"}
          />

          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Performance</h4>
          </div>
          <ComparisonRow
            label="Processor"
            getValue={(phone) => phone.specifications.processor.chipset}
            icon={Cpu}
          />
          <NumericComparisonRow
            label="RAM (max)"
            getValue={(phone) => getMaxRamGb(phone.specifications.memory.ram)}
            format={(v) => `${v}GB`}
            getLabel={(p) => `up to ${getMaxRamGb(p.specifications.memory.ram)}GB`}
          />
          <NumericComparisonRow
            label="Storage (max)"
            getValue={(phone) => getMaxStorageGb(phone.specifications.memory.storage)}
            format={(v) => (v >= 1024 ? `${(v / 1024).toFixed(1)}TB` : `${v}GB`)}
            getLabel={(p) => {
              const gb = getMaxStorageGb(p.specifications.memory.storage)
              return gb >= 1024 ? `up to ${(gb / 1024).toFixed(1)}TB` : `up to ${gb}GB`
            }}
          />

          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Camera</h4>
          </div>
          <NumericComparisonRow
            label="Rear Camera (main)"
            getValue={(phone) => getMpFromRear(phone.specifications.camera.rear)}
            format={(v) => `${v}MP`}
            icon={Camera}
            getLabel={(p) => p.specifications.camera.rear}
          />
          <ComparisonRow label="Front Camera" getValue={(phone) => phone.specifications.camera.front} />

          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Battery</h4>
          </div>
          <NumericComparisonRow
            label="Battery Capacity"
            getValue={(phone) => getMah(phone.specifications.battery.capacity)}
            format={(v) => `${v}mAh`}
            icon={Battery}
            getLabel={(p) => p.specifications.battery.capacity}
          />
          <ComparisonRow label="Charging" getValue={(phone) => phone.specifications.battery.charging} />

          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Design</h4>
          </div>
          <ComparisonRow label="Dimensions" getValue={(phone) => phone.specifications.design.dimensions} />
          <NumericComparisonRow
            label="Weight"
            getValue={(phone) => parseNumber(phone.specifications.design.weight)}
            format={(v) => `${v}g`}
            higherIsBetter={false}
            getLabel={(p) => p.specifications.design.weight}
          />

          {/* EXTRAS */}
          <div className="py-3">
            <h4 className="font-semibold text-sm gradient-text uppercase tracking-wider">Extras</h4>
          </div>
          {/* Feature matrix: Wireless Charging, NFC, 5G, High Refresh Rate, IP Rating */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
            <div className="font-medium gradient-text">Wireless Charging</div>
            {selectedPhones.map((p) => (
              <div key={p.id} className="flex items-center space-x-2">
                {p.specifications.battery.wireless ? (
                  <Badge className="bg-gradient-to-r from-green-500 to-green-600">
                    <Check className="h-3 w-3 mr-1" /> Yes
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">No</span>
                )}
              </div>
            ))}
            {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
              <div key={`empty-extras-wireless-${index}`} className="text-sm text-muted-foreground">-</div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
            <div className="font-medium">NFC</div>
            {selectedPhones.map((p) => (
              <div key={p.id} className="flex items-center space-x-2">
                {p.specifications.connectivity.nfc ? (
                  <Badge className="bg-green-600">
                    <Check className="h-3 w-3 mr-1" /> Yes
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">No</span>
                )}
              </div>
            ))}
            {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
              <div key={`empty-extras-nfc-${index}`} className="text-sm text-muted-foreground">-</div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
            <div className="font-medium">5G</div>
            {selectedPhones.map((p) => (
              <div key={p.id} className="flex items-center space-x-2">
                {p.specifications.connectivity.network.includes("5G") ? (
                  <Badge className="bg-green-600">
                    <Check className="h-3 w-3 mr-1" /> Yes
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">No</span>
                )}
              </div>
            ))}
            {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
              <div key={`empty-extras-5g-${index}`} className="text-sm text-muted-foreground">-</div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
            <div className="font-medium">High Refresh Rate</div>
            {selectedPhones.map((p) => {
              const hz = getHz(p.specifications.display.refreshRate)
              const high = hz >= 120
              return (
                <div key={p.id} className="flex items-center space-x-2">
                  {high ? (
                    <Badge className="bg-green-600">
                      <Check className="h-3 w-3 mr-1" /> {hz}Hz
                    </Badge>
                  ) : (
                    <span className="text-muted-foreground">{hz ? `${hz}Hz` : "N/A"}</span>
                  )}
                </div>
              )
            })}
            {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
              <div key={`empty-extras-hz-${index}`} className="text-sm text-muted-foreground">-</div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
            <div className="font-medium">IP Rating</div>
            {selectedPhones.map((p) => {
              const featureStr = (p.features || []).join(" ")
              const ipMatch = featureStr.match(/IP(\d{2})/i)
              const ip = ipMatch ? `IP${ipMatch[1]}` : "—"
              return <div key={p.id} className="text-sm">{ip}</div>
            })}
            {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
              <div key={`empty-extras-ip-${index}`} className="text-sm text-muted-foreground">-</div>
            ))}
          </div>
        </div>

        {selectedPhones.length > 0 && (
          <div className="flex justify-center pt-6">
            <Button asChild>
              <Link href={`/phones/${selectedPhones[0].id}`}>View {selectedPhones[0].name} Details</Link>
            </Button>
          </div>
        )}
      </div>
    )
  }

  const getInches = (size: string) => parseNumber(size) // e.g., 6.7"
  const getHz = (refresh?: string) => parseNumber(refresh)
  const getMah = (cap: string) => parseNumber(cap)
  const getBluetoothNum = (bt: string) => parseNumber(bt)
  const getWeightNum = (w: string) => parseNumber(w)
  const getCpuCores = (cpu: string) => {
    const m = cpu.match(/(\d+)\s*-?core/i)
    if (m) return parseInt(m[1], 10)
    // words mapping
    if (/octa/i.test(cpu)) return 8
    if (/hepta/i.test(cpu)) return 7
    if (/hexa/i.test(cpu)) return 6
    if (/penta/i.test(cpu)) return 5
    if (/quad/i.test(cpu)) return 4
    return 0
  }
  const getMpFromRear = (rear: string) => {
    // pick first number as main MP
    const m = rear.match(/(\d+\.?\d*)\s*MP/i)
    return m ? parseFloat(m[1]) : parseNumber(rear)
  }
  const getMaxRamGb = (ramList: string[]) => Math.max(...ramList.map((r) => parseNumber(r)))
  const getMaxStorageGb = (storageList: string[]) => {
    // Handle TB to GB (1TB = 1024GB)
    return Math.max(
      ...storageList.map((s) => {
        const isTb = /tb/i.test(s)
        const num = parseNumber(s)
        return isTb ? num * 1024 : num
      }),
    )
  }

  // --- NanoReview-style scoring helpers ---
  const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

  const scoreDisplay = (p: Phone) => {
    const hz = getHz(p.specifications.display.refreshRate)
    const ppiApprox = (() => {
      // Rough PPI proxy: parse width×height and size inches
      const res = p.specifications.display.resolution
      const m = res.match(/(\d+)\s*[×x]\s*(\d+)/)
      const w = m ? parseNumber(m[1]) : 0
      const h = m ? parseNumber(m[2]) : 0
      const inches = getInches(p.specifications.display.size) || 6.5
      if (!w || !h || !inches) return 400
      const diagPx = Math.sqrt(w * w + h * h)
      return Math.round(diagPx / inches)
    })()
    const typeBonus = /OLED|AMOLED|LTPO|Super Retina/i.test(p.specifications.display.type) ? 10 : 0
    const refreshScore = clamp(hz / 2, 0, 60) // 120Hz -> 60 points
    const ppiScore = clamp((ppiApprox - 300) / 4, 0, 60) // 540ppi -> 60
    return clamp(30 + typeBonus + refreshScore + ppiScore, 0, 100)
  }

  const scoreCamera = (p: Phone) => {
    const rearMp = getMpFromRear(p.specifications.camera.rear)
    const frontStr = p.specifications.camera.front
    const frontMp = (() => {
      const m = frontStr.match(/(\d+\.?\d*)\s*MP/i)
      return m ? parseFloat(m[1]) : 12
    })()
    const features = p.specifications.camera.features || []
    const hasOis = /stabil/i.test(features.join(" "))
    const oisBonus = hasOis ? 10 : 0
    return clamp(40 + clamp(rearMp / 4, 0, 30) + clamp(frontMp / 3, 0, 20) + oisBonus, 0, 100)
  }

  const scorePerformance = (p: Phone) => {
    const ram = getMaxRamGb(p.specifications.memory.ram)
    const storage = getMaxStorageGb(p.specifications.memory.storage)
    // Rating already exists, use it as a base proxy
    const base = clamp(p.rating * 20, 0, 100) // 4.5 -> 90
    const ramBonus = clamp((ram - 8) * 3, 0, 15)
    const storageBonus = clamp((storage >= 1024 ? 10 : storage >= 512 ? 6 : storage >= 256 ? 3 : 0), 0, 10)
    return clamp(base + ramBonus + storageBonus, 0, 100)
  }

  const scoreGaming = (p: Phone) => {
    const hz = getHz(p.specifications.display.refreshRate)
    const bigBattery = getMah(p.specifications.battery.capacity)
    const perf = scorePerformance(p)
    return clamp(0.5 * perf + clamp((hz - 60) * 0.7, 0, 25) + clamp((bigBattery - 4000) / 80, 0, 25), 0, 100)
  }

  const scoreBattery = (p: Phone) => {
    const cap = getMah(p.specifications.battery.capacity)
    const fast = /\b(\d+)W/i.exec(p.specifications.battery.charging || "")
    const fastW = fast ? parseInt(fast[1]) : 0
    const wireless = p.specifications.battery.wireless ? 10 : 0
    return clamp(clamp((cap - 3500) / 20, 0, 60) + clamp(fastW / 2, 0, 30) + wireless, 0, 100)
  }

  const scoreConnectivity = (p: Phone) => {
    const has5g = p.specifications.connectivity.network.includes("5G")
    const wifi7 = /Wi-Fi\s*7/i.test(p.specifications.connectivity.wifi)
    const bt = parseNumber(p.specifications.connectivity.bluetooth)
    const nfc = !!p.specifications.connectivity.nfc
    return clamp((has5g ? 35 : 0) + (wifi7 ? 30 : 15) + clamp((bt - 4) * 10, 0, 20) + (nfc ? 15 : 0), 0, 100)
  }

  const buildDifferences = (a: Phone, b: Phone) => {
    const reasonsA: string[] = []
    const reasonsB: string[] = []
    if (getHz(a.specifications.display.refreshRate) > getHz(b.specifications.display.refreshRate))
      reasonsA.push("Higher refresh rate display")
    if (getHz(b.specifications.display.refreshRate) > getHz(a.specifications.display.refreshRate))
      reasonsB.push("Higher refresh rate display")
    if (getMah(a.specifications.battery.capacity) > getMah(b.specifications.battery.capacity))
      reasonsA.push("Larger battery capacity")
    else if (getMah(b.specifications.battery.capacity) > getMah(a.specifications.battery.capacity))
      reasonsB.push("Larger battery capacity")
    if (getMpFromRear(a.specifications.camera.rear) > getMpFromRear(b.specifications.camera.rear))
      reasonsA.push("Higher-resolution main camera")
    else if (getMpFromRear(b.specifications.camera.rear) > getMpFromRear(a.specifications.camera.rear))
      reasonsB.push("Higher-resolution main camera")
    if (getMaxRamGb(a.specifications.memory.ram) > getMaxRamGb(b.specifications.memory.ram)) reasonsA.push("More RAM (max)")
    if (getMaxRamGb(b.specifications.memory.ram) > getMaxRamGb(a.specifications.memory.ram)) reasonsB.push("More RAM (max)")
    if (a.specifications.battery.wireless && !b.specifications.battery.wireless) reasonsA.push("Supports wireless charging")
    if (b.specifications.battery.wireless && !a.specifications.battery.wireless) reasonsB.push("Supports wireless charging")
    if (a.price < b.price) reasonsA.push(`Lower launch price ($${a.price} vs $${b.price})`)
    if (b.price < a.price) reasonsB.push(`Lower launch price ($${b.price} vs $${a.price})`)

    // Bluetooth version
    const btA = getBluetoothNum(a.specifications.connectivity.bluetooth)
    const btB = getBluetoothNum(b.specifications.connectivity.bluetooth)
    if (btA > btB) reasonsA.push(`Newer Bluetooth version (v${a.specifications.connectivity.bluetooth})`)
    if (btB > btA) reasonsB.push(`Newer Bluetooth version (v${b.specifications.connectivity.bluetooth})`)

    // CPU core count (approx)
    const coresA = getCpuCores(a.specifications.processor.cpu)
    const coresB = getCpuCores(b.specifications.processor.cpu)
    if (coresA > 0 && coresB > 0) {
      const diff = Math.abs(coresA - coresB)
      if (coresA > coresB) reasonsA.push(`CPU with a higher amount of cores (+${diff})`)
      if (coresB > coresA) reasonsB.push(`CPU with a higher amount of cores (+${diff})`)
    }

    // Weight (lighter is advantage)
    const wA = getWeightNum(a.specifications.design.weight)
    const wB = getWeightNum(b.specifications.design.weight)
    if (wA && wB) {
      if (wA < wB) reasonsA.push(`Lighter device (${wA}g vs ${wB}g)`)
      if (wB < wA) reasonsB.push(`Lighter device (${wB}g vs ${wA}g)`)
    }

    // NFC present
    if (a.specifications.connectivity.nfc && !b.specifications.connectivity.nfc) reasonsA.push("NFC support")
    if (b.specifications.connectivity.nfc && !a.specifications.connectivity.nfc) reasonsB.push("NFC support")
    return { reasonsA, reasonsB }
  }

  const formatCurrency = (val: string, curr: string) => {
    const n = Number(val)
    if (!Number.isFinite(n)) return "—"
    return curr === "BDT" ? `৳${n}` : `$${n}`
  }

  const formatMoney = (n: number) => {
    if (currency === "BDT") return `৳${n.toLocaleString("en-US")}`
    return `$${n.toLocaleString("en-US")}`
  }

  const labelForValueIndex = (v: number) => {
    if (v >= 60) return "Excellent"
    if (v >= 50) return "Good"
    if (v >= 40) return "Average"
    if (v >= 30) return "Mediocre"
    return "Poor"
  }

  const calculateValue = () => {
    if (selectedPhones.length !== 2) return
    const p0 = selectedPhones[0]
    const p1 = selectedPhones[1]
    const s0 = overallScore(p0)
    const s1 = overallScore(p1)
    const price0 = Number(priceInputs[p0.id]) || p0.price
    const price1 = Number(priceInputs[p1.id]) || p1.price
    const vi0raw = s0 / price0
    const vi1raw = s1 / price1
    // Normalize to 0..100 scale relative to both phones, centered ~40-60 like sample
    const maxVi = Math.max(vi0raw, vi1raw)
    const scale = 70 // tune scale
    const v0 = Math.round(((vi0raw / maxVi) * 20 + 40) * 10) / 10 // 40..60 band
    const v1 = Math.round(((vi1raw / maxVi) * 20 + 40) * 10) / 10
    const betterPct = Math.abs(((vi0raw - vi1raw) / Math.max(vi0raw, vi1raw)) * 100)
    const betterText = vi0raw >= vi1raw ? `${p0.name} offers ${betterPct.toFixed(1)}% better value` : `${p1.name} offers ${betterPct.toFixed(1)}% better value`
    const delta = Math.abs(price0 - price1)
    const moreExp = price0 > price1 ? p0.name : p1.name
    const cheaper = price0 > price1 ? p1.name : p0.name
    const deltaText = `It may not be worth paying an additional ${formatMoney(delta)} for ${moreExp} over ${cheaper}.`
    setValueResult({ v0, v1, label0: labelForValueIndex(v0), label1: labelForValueIndex(v1), betterText, deltaText })
  }

  // Numeric comparison row with percent bars and BEST highlight
  const NumericComparisonRow = ({
    label,
    getValue,
    format = (n: number) => n.toString(),
    icon: Icon,
    higherIsBetter = true,
    getLabel,
  }: {
    label: string
    getValue: (phone: Phone) => number
    format?: (v: number) => string
    icon?: any
    higherIsBetter?: boolean
    getLabel?: (phone: Phone, numeric: number) => string
  }) => {
    const values = selectedPhones.map((p: Phone) => getValue(p))
    const max = values.length ? Math.max(...values) : 0
    const min = values.length ? Math.min(...values) : 0
    const best = higherIsBetter ? max : min

    return (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
        <div className="flex items-center space-x-2 font-medium">
          {Icon && <Icon className="h-4 w-4 text-primary" />}
          <span className="gradient-text">{label}</span>
        </div>
        {selectedPhones.map((phone: Phone, index: number) => {
          const raw = values[index] ?? 0
          const pct = max > 0 ? Math.round((raw / max) * 100) : 0
          const isBest = raw === best && raw !== 0
          const labelText = getLabel ? getLabel(phone, raw) : format(raw)
          return (
            <div key={phone.id} className="space-y-2 group">
              <div className="flex items-center justify-between text-sm">
                <span className={isBest ? "font-semibold gradient-text" : "text-muted-foreground"}>{labelText}</span>
                <span className={`text-xs transition-colors duration-200 ${isBest ? "text-green-600 font-semibold" : "text-muted-foreground group-hover:text-foreground"}`}>{pct}%</span>
              </div>
              <Progress value={pct} className="h-2" />
              {isBest && (
                <div className="flex items-center space-x-1 text-green-600 text-xs animate-fade-in-up">
                  <Check className="h-3 w-3" />
                  <span className="font-medium">Best</span>
                </div>
              )}
            </div>
          )
        })}
        {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
          <div key={`empty-${index}`} className="text-sm text-muted-foreground">-</div>
        ))}
      </div>
    )
  }

  const addPhone = (phone: Phone) => {
    if (selectedPhones.length < 4) {
      setSelectedPhones([...selectedPhones, phone])
      setConfigByPhone((prev) => ({
        ...prev,
        [phone.id]: { ramIndex: 0, storageIndex: 0 },
      }))
      setPriceInputs((prev) => ({ ...prev, [phone.id]: phone.price.toString() }))
    }
  }

  const removePhone = (phoneId: string) => {
    setSelectedPhones(selectedPhones.filter((p) => p.id !== phoneId))
    setConfigByPhone(({ [phoneId]: _omit, ...rest }) => rest)
    setPriceInputs(({ [phoneId]: _omit2, ...rest }) => rest)
  }

  function ComparisonRow({
    label,
    getValue,
    icon: Icon,
  }: {
    label: string
    getValue: (phone: Phone) => string | number
    icon?: any
  }) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-3 border-b rounded-lg px-2">
        <div className="flex items-center space-x-2 font-medium">
          {Icon && <Icon className="h-4 w-4 text-primary" />}
          <span className="gradient-text">{label}</span>
        </div>
        {selectedPhones.map((phone: Phone) => (
          <div key={phone.id} className="text-sm text-muted-foreground">
            {getValue(phone)}
          </div>
        ))}
        {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, index) => (
          <div key={`empty-${index}`} className="text-sm text-muted-foreground">-</div>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Hero banner */}
        <section className="hero-section relative overflow-hidden rounded-2xl p-8 md:p-12 mb-8 animated-gradient hero-noise">
          <div className="relative z-10 animate-fade-in-up">
            <div className="grid lg:grid-cols-3">
              {/* reserve left column like layout */}
              <div className="hidden lg:block" aria-hidden></div>
              <div className="lg:col-span-2 lg:text-left text-center w-full mx-auto lg:mx-0">
                <h1 className="text-3xl md:text-4xl font-bold mb-3 gradient-text text-glow">
                  Compare Phones
                </h1>
                <p className="text-sm md:text-base mx-auto lg:mx-0 text-center lg:text-left max-w-full lg:max-w-none animate-fade-in-up-delay-1 text-color-wave">
                  Compare specifications, features, and prices side by side to find the perfect phone for you.
                </p>
              </div>
            </div>
          </div>
          
          {/* Floating background elements */}
          <div aria-hidden="true" role="presentation" className="absolute -top-10 -right-10 w-48 h-48 md:w-64 md:h-64 rounded-full blur-3xl opacity-20 bg-primary float" />
          <div aria-hidden="true" role="presentation" className="absolute -bottom-5 -left-5 w-32 h-32 md:w-40 md:h-40 rounded-full blur-2xl opacity-15 bg-accent float" style={{animationDelay: '1s'}} />

        </section>

        {/* Phone Selection */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Left Panel: fixed on large screens, normal on small */}
          <div className="relative" ref={leftColRef}>
            {/* Fixed panel (large screens) */}
            <div className="hidden lg:block fixed top-24" style={{ left: leftOffset, width: leftColWidth }}>
              <Card className="glass-panel card-hover accent-top-2 animate-fade-in-up-delay-2 max-h-[calc(100vh-8rem)] overflow-hidden">
                <CardHeader>
                  <CardTitle className="gradient-text text-glow">Add Phones to Compare</CardTitle>
                  <CardDescription>Select up to 4 phones to compare ({selectedPhones.length}/4)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 overflow-auto">
                  <div className="space-y-2">
                    <Label htmlFor="search">Search Phones</Label>
                    <Input
                      id="search"
                      placeholder="Search by name or brand..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand">Filter by Brand</Label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger>
                        <SelectValue placeholder="All brands" />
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
                  </div>

                  <div className="max-h-96 overflow-y-auto space-y-2">
                    {filteredPhones.map((phone) => (
                      <div
                        key={phone.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer hover-glow scale-hover"
                        onClick={() => addPhone(phone)}
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={phone.image || "/placeholder.svg"}
                            alt={phone.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div>
                            <div className="font-medium text-sm">{phone.name}</div>
                            <div className="text-xs text-muted-foreground">{phone.brand}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" disabled={selectedPhones.length >= 4}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Normal flow panel for small screens */}
            <div className="lg:hidden">
              <Card className="glass-panel card-hover accent-top-2 animate-fade-in-up-delay-2">
                <CardHeader>
                  <CardTitle className="gradient-text text-glow">Add Phones to Compare</CardTitle>
                  <CardDescription>Select up to 4 phones to compare ({selectedPhones.length}/4)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="search-sm">Search Phones</Label>
                    <Input
                      id="search-sm"
                      placeholder="Search by name or brand..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand-sm">Filter by Brand</Label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger>
                        <SelectValue placeholder="All brands" />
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
                  </div>

                  <div className="space-y-2">
                    {filteredPhones.map((phone) => (
                      <div
                        key={phone.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer hover-glow scale-hover"
                        onClick={() => addPhone(phone)}
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={phone.image || "/placeholder.svg"}
                            alt={phone.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div>
                            <div className="font-medium text-sm">{phone.name}</div>
                            <div className="text-xs text-muted-foreground">{phone.brand}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" disabled={selectedPhones.length >= 4}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-2 animate-fade-in-up-delay-3">
            <Card className="glass-panel accent-top-1">
              <CardHeader>
                <CardTitle>Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedPhones.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground animate-fade-in-up">
                    <Smartphone className="h-12 w-12 mx-auto mb-4 opacity-50 float" />
                    <p className="animate-fade-in-up-delay-1">Select phones from the left panel to start comparing</p>
                  </div>
                ) : selectedPhones.length === 2 ? (
                  <div className="space-y-8">
                    {/* --- NanoReview-style two-phone comparison --- */}
                    {/* Breadcrumb-like header */}
                    <div className="text-sm text-muted-foreground">
                      Home &gt; Smartphone comparison &gt; {selectedPhones[0].name} vs {selectedPhones[1].name} - which one to choose?
                    </div>

                    {/* Title and overall score */}
                    <div className="grid md:grid-cols-3 gap-6 items-center">
                      <div className="md:col-span-3 text-center space-y-3">
                        <h2 className="text-2xl md:text-3xl font-bold gradient-text text-glow animate-fade-in-up">
                          {selectedPhones[0].name} vs {selectedPhones[1].name}
                        </h2>
                        <div className="grid grid-cols-3 md:grid-cols-3 gap-4 items-center animate-fade-in-up-delay-1">
                          <div className="text-right slide-in-left">
                            <div className="text-3xl font-bold gradient-text text-glow">{Math.round(overallScore(selectedPhones[0]))}</div>
                            <div className="text-xs text-muted-foreground">out of 100</div>
                          </div>
                          <div className="text-center text-xl font-semibold pulse-glow gradient-text">VS</div>
                          <div className="text-left slide-in-right">
                            <div className="text-3xl font-bold gradient-text text-glow">{Math.round(overallScore(selectedPhones[1]))}</div>
                            <div className="text-xs text-muted-foreground">out of 100</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Primary usage selector */}
                    <div className="flex flex-wrap gap-2 items-center justify-center animate-fade-in-up-delay-2">
                      <span className="text-sm text-muted-foreground">Primary usage:</span>
                      {["balanced","gaming","camera","media","battery"].map((u) => (
                        <Button
                          key={u}
                          size="sm"
                          variant={usage === u ? "default" : "outline"}
                          className="hover-glow"
                          onClick={() => setUsage(u as typeof usage)}
                        >
                          {u === "camera" ? "Cameraphone" : u.charAt(0).toUpperCase() + u.slice(1)}
                        </Button>
                      ))}
                    </div>

                    {/* Memory selection */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {selectedPhones.map((p) => {
                        const cfg = configByPhone[p.id] || { ramIndex: 0, storageIndex: 0 }
                        return (
                          <div key={p.id} className="space-y-2">
                            <Label className="text-sm">Memory for {p.name}</Label>
                            <div className="flex gap-2">
                              <Select
                                value={String(cfg.ramIndex)}
                                onValueChange={(v) =>
                                  setConfigByPhone((prev) => ({ ...prev, [p.id]: { ...cfg, ramIndex: Number(v) } }))
                                }
                              >
                                <SelectTrigger className="w-[160px]"><SelectValue placeholder="RAM" /></SelectTrigger>
                                <SelectContent>
                                  {p.specifications.memory.ram.map((r, idx) => (
                                    <SelectItem key={idx} value={String(idx)}>{r}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>

                              <Select
                                value={String(cfg.storageIndex)}
                                onValueChange={(v) =>
                                  setConfigByPhone((prev) => ({ ...prev, [p.id]: { ...cfg, storageIndex: Number(v) } }))
                                }
                              >
                                <SelectTrigger className="w-[180px]"><SelectValue placeholder="Storage" /></SelectTrigger>
                                <SelectContent>
                                  {p.specifications.memory.storage.map((s, idx) => (
                                    <SelectItem key={idx} value={String(idx)}>{s}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Category scores */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {[
                        "Display", "Camera", "Performance", "Gaming", "Battery", "Connectivity"
                      ].map((cat, idx) => {
                        const s0 =
                          cat === "Display"
                            ? scoreDisplay(selectedPhones[0])
                            : cat === "Camera"
                              ? scoreCamera(selectedPhones[0])
                              : cat === "Performance"
                                ? scorePerformance(selectedPhones[0])
                              : cat === "Gaming"
                                ? scoreGaming(selectedPhones[0])
                                : cat === "Battery"
                                  ? scoreBattery(selectedPhones[0])
                                  : scoreConnectivity(selectedPhones[0])
                        const s1 =
                          cat === "Display"
                            ? scoreDisplay(selectedPhones[1])
                            : cat === "Camera"
                              ? scoreCamera(selectedPhones[1])
                              : cat === "Performance"
                                ? scorePerformance(selectedPhones[1])
                              : cat === "Gaming"
                                ? scoreGaming(selectedPhones[1])
                              : cat === "Battery"
                                  ? scoreBattery(selectedPhones[1])
                                  : scoreConnectivity(selectedPhones[1])
                        const max = Math.max(s0, s1)
                        const p0 = Math.round((s0 / max) * 100)
                        const p1 = Math.round((s1 / max) * 100)
                        return (
                          <div key={cat} className={`p-4 border rounded-lg card-hover accent-top-${(idx % 6) + 1} animate-fade-in-up-delay-${Math.min(idx + 1, 5)} scale-hover`}>
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{cat}</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-4 items-center">
                              <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="font-medium text-muted-foreground">{selectedPhones[0].name}</span>
                                  <span className="font-semibold">{Math.round(s0)}</span>
                                </div>
                                <Progress value={p0} />
                              </div>
                              <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="font-medium text-muted-foreground">{selectedPhones[1].name}</span>
                                  <span className="font-semibold">{Math.round(s1)}</span>
                                </div>
                                <Progress value={p1} />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Differences */}
                    <div>
                      <h3 className="text-xl font-bold mb-3">Key differences</h3>
                      <p className="text-sm text-muted-foreground mb-3">An overview of the main advantages of each smartphone</p>
                      {(() => {
                        const { reasonsA, reasonsB } = buildDifferences(selectedPhones[0], selectedPhones[1])
                        return (
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-4 border rounded-lg">
                              <h4 className="font-semibold mb-2">Reasons to consider {selectedPhones[0].name}</h4>
                              <ul className="list-disc pl-5 space-y-1 text-sm">
                                {reasonsA.length ? reasonsA.map((r, i) => <li key={i}>{r}</li>) : <li>No major advantages</li>}
                              </ul>
                            </div>
                            <div className="p-4 border rounded-lg">
                              <h4 className="font-semibold mb-2">Reasons to consider {selectedPhones[1].name}</h4>
                              <ul className="list-disc pl-5 space-y-1 text-sm">
                                {reasonsB.length ? reasonsB.map((r, i) => <li key={i}>{r}</li>) : <li>No major advantages</li>}
                              </ul>
                            </div>
                          </div>
                        )
                      })()}
                    </div>

                    {/* Value for money */}
                    <div className="p-4 border rounded-lg space-y-4 glass-panel card-hover accent-top-3 animate-fade-in-up-delay-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">Value for money</h3>
                        <Select value={currency} onValueChange={setCurrency}>
                          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Currency" /></SelectTrigger>
                          <SelectContent>
                            {["USD","BDT","EUR","GBP","CAD","AUD"].map((c) => (
                              <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedPhones.map((p) => (
                          <div key={p.id} className="space-y-2">
                            <Label htmlFor={`price-${p.id}`} className="text-sm">Avg. Price* ({p.name})</Label>
                            <Input
                              id={`price-${p.id}`}
                              value={priceInputs[p.id] || ''}
                              onChange={(e) => setPriceInputs((prev) => ({ ...prev, [p.id]: e.target.value }))}
                              placeholder="Enter price"
                              type="number"
                              className=""
                            />
                            <div className="text-xs text-muted-foreground">{formatCurrency(priceInputs[p.id] || '', currency)}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-3">
                        <Button onClick={calculateValue}>Calculate</Button>
                        <span className="text-xs text-muted-foreground">To get an accurate value-for-money index, update the default prices with actual prices and press Calculate.</span>
                      </div>

                      {valueResult && (
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="p-3 border rounded-md">
                            <div className="text-xs text-muted-foreground">{selectedPhones[0].name}</div>
                            <div className="text-2xl font-bold">{valueResult.v0}</div>
                            <div className="text-xs">({valueResult.label0})</div>
                          </div>
                          <div className="flex items-center justify-center text-sm font-medium">VS</div>
                          <div className="p-3 border rounded-md">
                            <div className="text-xs text-muted-foreground">{selectedPhones[1].name}</div>
                            <div className="text-2xl font-bold">{valueResult.v1}</div>
                            <div className="text-xs">({valueResult.label1})</div>
                          </div>
                          <div className="md:col-span-3 p-3 bg-muted/40 rounded-md text-sm">
                            {valueResult.betterText}. {valueResult.deltaText}
                          </div>
                          <div className="md:col-span-3 text-xs text-muted-foreground">Please note: Our camera and battery review is still in progress and may result in an adjusted value index.</div>
                        </div>
                      )}
                    </div>

                    {/* Sections similar to NanoReview */}
                    <Tabs defaultValue="differences" className="mt-4 animate-fade-in-up-delay-5">
                      <TabsList className="bg-muted/50">
                        <TabsTrigger value="differences">Differences</TabsTrigger>
                        <TabsTrigger value="specs">Specs</TabsTrigger>
                        <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
                        <TabsTrigger value="battery">Battery life</TabsTrigger>
                        <TabsTrigger value="camera">Camera</TabsTrigger>
                        <TabsTrigger value="comments">Comments</TabsTrigger>
                      </TabsList>
                      <TabsContent value="differences" className="mt-4">
                        {/* Reuse differences block */}
                        {(() => {
                          const { reasonsA, reasonsB } = buildDifferences(selectedPhones[0], selectedPhones[1])
                          return (
                            <div className="grid md:grid-cols-2 gap-6">
                              <div className="p-4 border rounded-lg">
                                <h4 className="font-semibold mb-2">Reasons to consider {selectedPhones[0].name}</h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                  {reasonsA.length ? reasonsA.map((r, i) => <li key={i}>{r}</li>) : <li>No major advantages</li>}
                                </ul>
                              </div>
                              <div className="p-4 border rounded-lg">
                                <h4 className="font-semibold mb-2">Reasons to consider {selectedPhones[1].name}</h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                  {reasonsB.length ? reasonsB.map((r, i) => <li key={i}>{r}</li>) : <li>No major advantages</li>}
                                </ul>
                              </div>
                            </div>
                          )
                        })()}
                      </TabsContent>
                      <TabsContent value="specs" className="mt-4 space-y-4">
                        <div>
                          <h3 className="text-xl font-bold">Tests and specifications</h3>
                          <p className="text-sm text-muted-foreground">Comparison table of technical specifications and tests</p>
                        </div>
                        {selectedPhones.length === 2 ? renderTwoPhoneSpecs() : renderDetailedTable()}
                      </TabsContent>
                      <TabsContent value="benchmarks" className="mt-4 text-sm text-muted-foreground">
                        Benchmark details can be integrated here (Geekbench, AnTuTu, Compute). Hook into real data when available.
                      </TabsContent>
                      <TabsContent value="battery" className="mt-4 text-sm text-muted-foreground">
                        Battery endurance charts and charging tests can be shown here when data is available.
                      </TabsContent>
                      <TabsContent value="camera" className="mt-4 text-sm text-muted-foreground">
                        Camera subscores, samples and notes can be presented here (e.g., daylight/night, zoom, video).
                      </TabsContent>
                      <TabsContent value="comments" className="mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="comment-name">Name</Label>
                          <Input id="comment-name" placeholder="Your name" />
                          <Label htmlFor="comment-msg" className="mt-2">Message</Label>
                          <Input id="comment-msg" placeholder="Write a comment" />
                          <Button className="mt-2">Send</Button>
                        </div>
                      </TabsContent>
                    </Tabs>

                    {/* Detailed specs table below */}
                    <Separator />
                    {renderDetailedTable()}

                    {/* Further details */}
                    <Card className="mt-6 glass-panel card-hover accent-top-4 animate-fade-in-up">
                      <CardHeader>
                        <CardTitle>Further details</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <div className="font-semibold mb-1">Notes on {selectedPhones[0].name}:</div>
                            <ul className="list-disc pl-5 text-sm space-y-1">
                              <li>Supports up to 2 eSIMs. Availability of physical SIM slots may vary by region.</li>
                              <li>Premium build materials and reinforced glass on both sides.</li>
                            </ul>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            *Disclaimer! NFC, GSM network support, and some other specs can be different depending on the country.
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Conclusion */}
                    <Card className="mt-6 glass-panel card-hover accent-top-5 animate-fade-in-up-delay-1">
                      <CardHeader>
                        <CardTitle>Conclusion</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{buildConclusionText()}</p>
                      </CardContent>
                    </Card>

                    {/* Cast your vote */}
                    <Card className="mt-6 glass-panel card-hover accent-top-6 animate-fade-in-up-delay-2">
                      <CardHeader>
                        <CardTitle>Cast your vote</CardTitle>
                        <CardDescription>So, which phone would you choose?</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-3 gap-4 items-center">
                          <div className="space-y-2 text-center">
                            <Button className="w-full hover-glow" onClick={() => setVotes((v) => ({ ...v, a: v.a + 1 }))}>{selectedPhones[0].name}</Button>
                            <div className="text-sm font-medium">{votes.a} votes</div>
                          </div>
                          <div className="text-center font-semibold">VS</div>
                          <div className="space-y-2 text-center">
                            <Button className="w-full hover-glow" variant="outline" onClick={() => setVotes((v) => ({ ...v, b: v.b + 1 }))}>{selectedPhones[1].name}</Button>
                            <div className="text-sm font-medium">{votes.b} votes</div>
                          </div>
                        </div>
                        {(() => {
                          const total = votes.a + votes.b
                          const pa = total ? Math.round((votes.a / total) * 100) : 0
                          const pb = total ? 100 - pa : 0
                          return (
                            <div className="mt-4 text-sm text-muted-foreground text-center">
                              {total > 0 ? (
                                <>
                                  <div className="mb-1">{selectedPhones[0].name}: {pa}% • {selectedPhones[1].name}: {pb}%</div>
                                  <div>Total votes: {total}</div>
                                </>
                              ) : (
                                <div>Be the first to vote</div>
                              )}
                            </div>
                          )
                        })()}
                      </CardContent>
                    </Card>

                    {/* Related comparisons */}
                    <Card className="mt-6 glass-panel card-hover accent-top-2 animate-fade-in-up-delay-3">
                      <CardHeader>
                        <CardTitle>Related comparisons</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="list-decimal pl-5 space-y-1 text-sm">
                          <li>{selectedPhones[0].name} vs Xiaomi 15 Ultra</li>
                          <li>{selectedPhones[0].name} vs Samsung Galaxy Z Fold 7</li>
                          <li>{selectedPhones[0].name} vs Apple iPhone 16 Pro Max</li>
                          <li>{selectedPhones[0].name} vs OnePlus 13</li>
                          <li>{selectedPhones[0].name} vs Samsung Galaxy S25</li>
                          <li>{selectedPhones[1].name} vs Apple iPhone 16 Pro Max</li>
                          <li>{selectedPhones[1].name} vs Apple iPhone 15 Pro Max</li>
                          <li>{selectedPhones[1].name} vs Xiaomi 15 Ultra</li>
                          <li>{selectedPhones[1].name} vs OnePlus 13</li>
                        </ul>
                        <div className="mt-3">
                          <Button variant="outline" className="hover-glow" asChild>
                            <Link href="/phones">Compare other phones</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <div className="space-y-6">{renderDetailedTable()}</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
