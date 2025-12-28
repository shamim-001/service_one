"use client"

import { useEffect, useRef } from "react"

interface HubSpotFormProps {
    portalId: string
    formId: string
    region?: string
}

export default function HubSpotForm({ portalId, formId, region = "na1" }: HubSpotFormProps) {
    // Use a ref to ensure we only render the form once per mount
    const hasRendered = useRef(false)
    const containerId = `hubspot-form-${formId}`

    useEffect(() => {
        if (hasRendered.current) return

        // Check if script is already present
        const scriptId = "hubspot-form-script"
        let script = document.getElementById(scriptId) as HTMLScriptElement

        const renderForm = () => {
            if (window.hbspt) {
                // Clear container first to prevent duplicates on hot reload or re-mount
                const container = document.getElementById(containerId)
                if (container) {
                    container.innerHTML = ""
                }

                window.hbspt.forms.create({
                    region: region,
                    portalId: portalId,
                    formId: formId,
                    target: `#${containerId}`,
                })
                hasRendered.current = true
            }
        }

        if (!script) {
            script = document.createElement("script")
            script.id = scriptId
            script.src = "//js.hsforms.net/forms/embed/v2.js"
            script.async = true
            script.defer = true

            script.onload = () => {
                renderForm()
            }

            document.body.appendChild(script)
        } else if (window.hbspt) {
            // Script already loaded, render immediately
            renderForm()
        } else {
            // Script exists but might not be fully loaded, wait for it
            script.addEventListener('load', renderForm)
            return () => {
                script.removeEventListener('load', renderForm)
            }
        }
    }, [portalId, formId, region, containerId])

    return (
        <div id={containerId} className="hubspot-form-container min-h-[300px]" />
    )
}

// Add type definition for window.hbspt
declare global {
    interface Window {
        hbspt: {
            forms: {
                create: (config: any) => void
            }
        }
    }
}
