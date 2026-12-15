import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages with a project repo only (not username.github.io):
  // basePath: "/your-repo-name",
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);