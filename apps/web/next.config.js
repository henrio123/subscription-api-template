/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@subscription-api-template/ui', '@subscription-api-template/sdk', '@subscription-api-template/config'],
  images: {
    domains: ['localhost'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig
