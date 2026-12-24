import "server-only";

export const env = {
  // Test API, used until API_URL is set
  apiUrl: (
    process.env.API_URL || "https://jsonplaceholder.typicode.com"
  ).replace(/\/+$/, ""),
};
