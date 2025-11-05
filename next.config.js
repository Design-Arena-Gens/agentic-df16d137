/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {},
  serverExternalPackages: ['langchain', '@langchain/core', '@langchain/openai', '@langchain/langgraph', 'faiss-node'],
};

module.exports = nextConfig;
