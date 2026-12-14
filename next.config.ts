import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Ticketing Management System was renamed Healthcare Salesforce Solutions.
      { source: "/products/ticketing", destination: "/products/healthcare-salesforce-solutions", permanent: true },
    ];
  },
};

export default nextConfig;
