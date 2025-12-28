import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import PageSection from "@/components/PageSection"
import SectionTitle from "@/components/SectionTitle"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "UrbanNest Realty - Find Your Next Home with Confidence",
  description:
    "Expert residential buying and selling support with data-driven insights and personal guidance. Serving urban neighborhoods and growing suburbs.",
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <PageSection className="bg-gradient-to-br from-[#0B1120] to-[#1a2332] text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            Find your next home with confidence.
          </h1>
          <p className="mb-8 text-lg text-gray-300 text-pretty md:text-xl lg:text-2xl">
            UrbanNest Realty helps you buy and sell residential properties with data‑driven insights and personal
            guidance.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-[#10B981] text-white hover:bg-[#059669] w-full sm:w-auto">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-gray-400 md:text-base">Serving urban neighborhoods and growing suburbs.</p>
        </div>
      </PageSection>

      {/* Services / Value Props */}
      <PageSection className="bg-[#F3F4F6]">
        <div className="mb-12 text-center">
          <SectionTitle>Why work with us</SectionTitle>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Residential buying and selling support",
              description: "Expert guidance through every step of your property transaction.",
            },
            {
              title: "Accurate price guidance",
              description: "Data-driven insights based on comprehensive local market analysis.",
            },
            {
              title: "End‑to‑end transaction assistance",
              description: "Complete support from initial search to final closing.",
            },
            {
              title: "Responsive communication",
              description: "Clear updates and timely responses throughout your journey.",
            },
          ].map((service, index) => (
            <Card key={index} className="border-none shadow-sm">
              <CardContent className="p-6">
                <h3 className="mb-3 text-lg font-semibold text-[#0B1120] text-balance">{service.title}</h3>
                <p className="text-sm text-[#6B7280] text-pretty leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </PageSection>

      {/* About Section */}
      <PageSection className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle className="mb-6">About UrbanNest Realty</SectionTitle>
          <p className="text-lg text-[#6B7280] text-pretty leading-relaxed">
            UrbanNest Realty is a professional, client-focused real estate brokerage specializing in urban and suburban
            residential properties. We combine local market expertise with modern technology to provide personalized
            service that helps our clients make informed decisions. Our commitment to transparency, responsive
            communication, and data-driven guidance has made us a trusted partner for buyers and sellers throughout the
            region.
          </p>
        </div>
      </PageSection>

      {/* Featured Neighborhoods */}
      <PageSection className="bg-[#F3F4F6]">
        <div className="mb-12 text-center">
          <SectionTitle>Areas we serve</SectionTitle>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: "Downtown",
              description: "Vibrant urban living with modern amenities and cultural attractions.",
            },
            {
              name: "Riverside",
              description: "Scenic waterfront properties with parks and recreational spaces.",
            },
            {
              name: "Greenfield Suburbs",
              description: "Family-friendly neighborhoods with excellent schools and shopping.",
            },
            {
              name: "Lakeside District",
              description: "Peaceful lakeside homes offering tranquility and natural beauty.",
            },
          ].map((area, index) => (
            <Card key={index} className="border-none shadow-sm">
              <CardContent className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-[#0B1120]">{area.name}</h3>
                <p className="text-sm text-[#6B7280] text-pretty leading-relaxed">{area.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </PageSection>
    </>
  )
}
