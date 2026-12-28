/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/guides',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/guides/personal-loan-planning-guide',
        destination: '/blog/personal-loan-eligibility',
        permanent: true,
      },
      {
        source: '/guides/home-loan-buyers-guide',
        destination: '/blog/home-loan-eligibility-documents-process',
        permanent: true,
      },
      {
        source: '/guides/new-and-used-car-financing-guide',
        destination: '/blog/car-loan-vs-used-car-loan',
        permanent: true,
      },
      {
        source: '/guides/loan-against-property-guide',
        destination: '/blog/loan-against-property-guide',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
