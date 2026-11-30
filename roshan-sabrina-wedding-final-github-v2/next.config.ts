import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/sr", destination: "/invite/sabrinaroshan" },
      { source: "/sr/rsvp", destination: "/invite/sabrinaroshan/rsvp" },
      { source: "/sr/locations", destination: "/invite/sabrinaroshan/locations" },
      { source: "/rs", destination: "/invite/roshansabrina" },
      { source: "/rs/rsvp", destination: "/invite/roshansabrina/rsvp" },
      { source: "/rs/locations", destination: "/invite/roshansabrina/locations" },
    ];
  },
};

export default nextConfig;
