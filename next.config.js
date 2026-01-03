/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // 关键：强制把 Turbopack 的 root 固定到当前项目目录
    root: __dirname,
  },
};

module.exports = nextConfig;
