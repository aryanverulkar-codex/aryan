/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // plain HTML, CSS and JS in out/, no server needed
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
