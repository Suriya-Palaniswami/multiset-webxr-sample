import type { MapType } from "./interfaces";

// Credentials are now sourced from environment variables.
// Ensure you define these in a local .env (not committed)
// For Vite to expose them to the client, they MUST start with `VITE_`.

export const CLIENT_ID: string = import.meta.env.VITE_CLIENT_ID as string;
export const CLIENT_SECRET: string = import.meta.env.VITE_CLIENT_SECRET as string;
export const CODE: string = (import.meta.env.VITE_CODE as string) || "";

export const CURRENT_MAP_TYPE: MapType = "map";

// API endpoints (do not modify)
export const SDK_AUTH_URL = "https://api.multiset.ai/v1/m2m/token";
export const QUERY_URL = "https://api.multiset.ai/v1/vps/map/query-form";
export const MAP_DETAILS_URL = "https://api.multiset.ai/v1/vps/map/";
export const FILE_DOWNLOAD_URL = "https://api.multiset.ai/v1/file";