// @ts-ignore
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remova a chave 'experimental' se ela estiver dando erro de tipo
  // e use apenas as configurações padrão.
  reactStrictMode: true,
};

// @ts-ignore
export default withPWA(nextConfig);
