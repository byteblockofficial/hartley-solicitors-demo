import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/hartley-solicitors-demo",
  images: { unoptimized: true },
};

export default nextConfig;
