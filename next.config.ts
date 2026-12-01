import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 소비(/spend) 기능은 삭제했다. 이미 색인·공유된 주소는 여행 메인으로 보낸다.
  async redirects() {
    return [
      { source: "/spend", destination: "/travel", permanent: true },
      { source: "/spend/:path*", destination: "/travel", permanent: true },
    ];
  },
};

export default nextConfig;
