import { Card, CardContent } from "@/components/ui/card"
import PageSection from "@/components/PageSection"
import SectionTitle from "@/components/SectionTitle"
import HubSpotForm from "@/components/HubSpotForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - UrbanNest Realty",
  description:
    "Get in touch with UrbanNest Realty to discuss your real estate goals. We serve Dhaka and surrounding areas.",
}

export default function ContactPage() {
  return (
    <>
      {/* Intro Section */}
      <PageSection className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle className="mb-4">Get in touch</SectionTitle>
          <p className="text-lg text-[#6B7280] text-pretty leading-relaxed">
            Reach out to discuss your real estate goals. We'll respond as soon as possible.
          </p>
        </div>
      </PageSection>

      {/* Contact Details */}
      <PageSection className="bg-[#F3F4F6]">
        <div className="mx-auto max-w-3xl">
          <Card className="border-none shadow-sm">
            <CardContent className="p-8">
              <h3 className="mb-6 text-2xl font-semibold text-[#0B1120]">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-sm font-medium text-[#6B7280]">Email</p>
                  <a
                    href="mailto:servicewebone@gmail.com"
                    className="text-lg text-[#10B981] hover:text-[#059669] transition-colors"
                  >
                    servicewebone@gmail.com
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-[#6B7280]">Phone</p>
                  <a href="tel:01749181410" className="text-lg text-[#10B981] hover:text-[#059669] transition-colors">
                    01749181410
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-[#6B7280]">Service Area</p>
                  <p className="text-lg text-[#0B1120]">Serving Dhaka and surrounding areas.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </PageSection>

      <PageSection className="bg-white">
        <div className="mx-auto max-w-3xl">
          <Card className="border-none shadow-sm">
            <CardContent className="p-8">
              <h3 className="mb-4 text-2xl font-semibold text-[#0B1120]">Send us a message</h3>

              <HubSpotForm
                region="na2"
                portalId="244715104"
                formId="58258b40-43fe-4c3f-a353-de524012c9a4"
              />
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </>
  )
}
