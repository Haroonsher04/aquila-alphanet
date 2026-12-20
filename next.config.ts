import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Ticketing Management System was renamed Healthcare Salesforce Solutions.
      { source: "/products/ticketing", destination: "/products/healthcare-salesforce-solutions", permanent: true },
      // Removed products.
      { source: "/products/woundwise", destination: "/specialties/wound-care-ehr", permanent: true },
      { source: "/products/personic-emr", destination: "/products/aquila-ehr", permanent: true },
      // Pages from the previous website that Google still knows about.
      { source: "/ehr-electronic-health-record", destination: "/products/aquila-ehr", permanent: true },
      { source: "/ehr-electronic-health-record-2", destination: "/products/aquila-ehr", permanent: true },
      { source: "/practice-managment", destination: "/products/aquila-ehr", permanent: true },
      { source: "/credentialing-services", destination: "/products/credentialing", permanent: true },
      { source: "/team-member", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
