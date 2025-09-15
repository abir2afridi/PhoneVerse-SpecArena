import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { PhoneDetailsClient } from "@/components/phone-details-client"
import { phones } from "@/lib/mock-data"

interface PhonePageProps {
  params: {
    id: string
  }
}

export default function PhonePage({ params }: PhonePageProps) {
  const phone = phones.find((p) => p.id === params.id)

  if (!phone) {
    notFound()
  }

  const relatedPhones = phones.filter((p) => p.brand === phone.brand && p.id !== phone.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-background bg-pattern">
      <Header />
      <PhoneDetailsClient phone={phone} relatedPhones={relatedPhones} />
    </div>
  )
}
