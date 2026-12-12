/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'fosfor\'s registry',
    description: 'My kasm workspaces',
    icon: '/img/logo.svg',
    listUrl: 'https://fo5for.github.io/kasm_registry/',
    contactUrl: 'https://github.com/fo5for/kasm_registry/issues',
  },
  reactStrictMode: true,
  basePath: '/kasm_registry/1.0',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
