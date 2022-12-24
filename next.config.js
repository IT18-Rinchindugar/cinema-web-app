/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['www.shutterstock.com', 'static.umateatr.mn'],
  },
  reactStrictMode: true,
  swcMinify: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });
    return config;
  }
}

module.exports = nextConfig