// Public files are served under the base path the app is deployed to
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
