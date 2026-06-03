/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  env: {
    BUSINESS_NAME: 'The Sun Imperial',
    BUSINESS_PHONE: '',
    BUSINESS_ADDRESS: 'Kanba Hospital, Nikol, Ahmedabad, Gujarat 380049',
  },
};

module.exports = nextConfig;
