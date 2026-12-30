/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `next build` writes plain files to `out/` for shared hosting. There is no server, so
  // redirects and headers live in `public/.htaccess` and images are served as they are.
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
