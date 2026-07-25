import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "coursera-university-assets.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year cache for images
    // Local SVG thumbnails (blog covers) served through next/image
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Optimize for mobile performance
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@heroicons/react",
      "react-icons",
      "@react-three/fiber",
      "@react-three/drei",
      "three",
      "swiper",
      "react-icon-cloud",
      "react-parallax-tilt",
      "react-markdown",
    ],
  },
  // Enable compression
  compress: true,
  // Optimize production builds
  // swcMinify: true, // Deprecated in Next.js 15 (enabled by default)
  
  // Webpack optimizations
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Optimize bundle splitting
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: "all",
          maxInitialRequests: 25,
          minSize: 20000,
          cacheGroups: {
            default: false,
            vendors: false,
            // Separate three.js related libraries
            three: {
              name: "three",
              chunks: "all",
              test: /[\\/]node_modules[\\/](@react-three|three|maath)[\\/]/,
              priority: 25,
              reuseExistingChunk: true,
            },
            // Separate particles library
            particles: {
              name: "particles",
              chunks: "all",
              test: /[\\/]node_modules[\\/](@tsparticles|tsparticles)[\\/]/,
              priority: 22,
              reuseExistingChunk: true,
            },
            // Separate icon cloud
            iconCloud: {
              name: "icon-cloud",
              chunks: "all",
              test: /[\\/]node_modules[\\/]react-icon-cloud[\\/]/,
              priority: 18,
              reuseExistingChunk: true,
            },
            // Separate icon libraries
            icons: {
              name: "icons",
              chunks: "all",
              test: /[\\/]node_modules[\\/](lucide-react|@heroicons|react-icons)[\\/]/,
              priority: 20,
              reuseExistingChunk: true,
            },
            // Separate heavy libraries
            vendor: {
              name: "vendor",
              chunks: "all",
              test: /[\\/]node_modules[\\/]/,
              priority: 10,
              reuseExistingChunk: true,
            },
          },
        },
      };
    }
    return config;
  },
  
  // Production optimizations
  productionBrowserSourceMaps: false, // Disable source maps in production for smaller bundles
  poweredByHeader: false, // Remove X-Powered-By header
};

export default withBundleAnalyzer(nextConfig);
