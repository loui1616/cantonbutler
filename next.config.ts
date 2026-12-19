import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  serverExternalPackages: ["qrcode"],
  devIndicators: false,
  agentRules: false,
};

export default nextConfig;
