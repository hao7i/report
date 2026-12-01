// Stand-in payload for GET {API_URL} (ICMPReport/GetGeneralResults).
//
// The real endpoint lives on an internal host (smportalapi) that is not
// resolvable outside the corporate network, so this keeps the map usable
// during local development.
//
// NOTE: this shape is an assumption, not the documented contract. When the
// real response is known, adjust normalizeResult() in components/Map.vue -
// that is the only place the field names are read.
export default [
  { id: 1, name: 'Beijing', latitude: 39.913818, longitude: 116.363625, status: 'ok', avgLatencyMs: 12, packetLossPct: 0 },
  { id: 2, name: 'Shanghai', latitude: 31.230391, longitude: 121.473701, status: 'ok', avgLatencyMs: 18, packetLossPct: 0 },
  { id: 3, name: 'Guangzhou', latitude: 23.129110, longitude: 113.264385, status: 'degraded', avgLatencyMs: 87, packetLossPct: 4.5 },
  { id: 4, name: 'Chengdu', latitude: 30.572815, longitude: 104.066801, status: 'ok', avgLatencyMs: 34, packetLossPct: 0.2 },
  { id: 5, name: 'Xi\'an', latitude: 34.341575, longitude: 108.939774, status: 'degraded', avgLatencyMs: 102, packetLossPct: 7.1 },
  { id: 6, name: 'Harbin', latitude: 45.803775, longitude: 126.534967, status: 'down', avgLatencyMs: null, packetLossPct: 100 },
  { id: 7, name: 'Kunming', latitude: 24.880095, longitude: 102.832891, status: 'ok', avgLatencyMs: 41, packetLossPct: 0 },
  { id: 8, name: 'Urumqi', latitude: 43.825592, longitude: 87.616848, status: 'down', avgLatencyMs: null, packetLossPct: 100 }
]
