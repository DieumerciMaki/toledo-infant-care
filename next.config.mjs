const basePath = process.env.SITE_BASE_PATH || "";
export default {
  output: "export",
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
