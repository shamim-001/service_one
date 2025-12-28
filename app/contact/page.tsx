import { Card, CardContent } from "@/components/ui/card"
import PageSection from "@/components/PageSection"
import SectionTitle from "@/components/SectionTitle"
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

      {/* HubSpot Form Section */}
      <PageSection className="bg-white">
        <div className="mx-auto max-w-3xl">
          <Card className="border-none shadow-sm">
            <CardContent className="p-8">
              <h3 className="mb-4 text-2xl font-semibold text-[#0B1120]">Send us a message</h3>

              {/* HubSpot Form Placeholder */}
              <div className="rounded-lg bg-[#F3F4F6] p-6">
                <p className="mb-4 text-sm text-[#6B7280]">HubSpot contact form will be embedded here.</p>
                <div id="hubspot-form-root">
                  {/* 
                    DUMMY HUBSPOT EMBED CODE - REPLACE WITH REAL HUBSPOT EMBED
                    
                    To add your HubSpot form:
                    1. Go to your HubSpot account and create a form
                    2. Get the embed code from HubSpot
                    3. Replace the commented code below with your real embed script
                    
                    Example HubSpot embed code format:
                    <script
                      type="text/javascript"
                      id="hs-script-loader"
                      async
                      defer
                      src="//js.hs-scripts.com/XXXXXXX.js"
                    ></script>
                    
                    Or use the HubSpot form embed snippet:
                    <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/embed/v2.js"></script>
                    <script>
                      hbspt.forms.create({
                        region: "na1",
                        portalId: "XXXXXXX",
                        formId: "XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX"
                      });
                    </script>
                  */}
                  <div className="flex items-center justify-center py-12">
                    <p className="text-center text-[#6B7280]">Form placeholder - add your HubSpot embed code here</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#6B7280]">
                Note: Replace the placeholder above with your actual HubSpot form embed code.
              </p>
            </CardContent>
          </Card>
        </div>
      </PageSection>
    </>
  )
}
