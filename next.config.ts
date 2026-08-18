import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Nav.tsx logo uses quality={100}. Declaring it here suppresses the
    // "quality not configured in images.qualities" warning from next/image.
    qualities: [75, 100],
  },
};

export default nextConfig;
