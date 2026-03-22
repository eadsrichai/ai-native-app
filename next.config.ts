import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      }
    ],
  },

  // devIndicators: {
  //   position: 'bottom-right'
  // },

  devIndicators: false, // ปิดแถบ "Development" ในมุมขวาล่าง
}

export default nextConfig
