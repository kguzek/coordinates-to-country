export const apps = [
  {
    name: "ctc-api",
    script: "dist/index.js",
    env: {
      NODE_PORT: 5050,
      TRUST_PROXY: 1,
    },
  },
];
