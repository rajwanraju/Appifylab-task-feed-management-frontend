import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  
  async rewrites() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
  
  images: {
    remotePatterns: (() => {
      const imageUrl = process.env.NEXT_PUBLIC_IMAGE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      
      try {
        const url = new URL(imageUrl);
        
        return [
          {
            protocol: url.protocol.replace(':', '') as 'http' | 'https',
            hostname: url.hostname,
            port: url.port || '',
            pathname: '/**',
          },
        ];
      } catch {
        // If it's just a domain without protocol
        return [
          {
            protocol: 'https' as const,
            hostname: imageUrl,
            port: '',
            pathname: '/**',
          },
        ];
      }
    })(),
  },
};

export default nextConfig;