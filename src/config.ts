import type { MapType } from "./interfaces";

// Enter your credentials here
export const CLIENT_ID = "16066029-f60d-4ff8-935a-3910742bc64f";
export const CLIENT_SECRET = "43b83f26a20e34bc437d62e592e4a90e190d7abe8f14790382a6cee960191878";
export const CURRENT_MAP_TYPE: MapType = "map";
export const CODE = "MapCode/MapsetCode";

// API endpoints (do not modify)
export const SDK_AUTH_URL = "https://api.multiset.ai/v1/m2m/token";
export const QUERY_URL = "https://api.multiset.ai/v1/vps/map/query-form";
export const MAP_DETAILS_URL = "https://api.multiset.ai/v1/vps/map/";
export const FILE_DOWNLOAD_URL = "https://api.multiset.ai/v1/file";