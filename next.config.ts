import type { NextConfig } from "next"

const nextConfig: NextConfig = {}

export default nextConfig

// Lets `next dev` use Cloudflare bindings/env locally (no-op in production builds).
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare"
initOpenNextCloudflareForDev()
