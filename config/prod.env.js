'use strict'
// Values are read from the shell environment at build time, so secrets
// such as the Mapbox token never need to be committed.
module.exports = {
  NODE_ENV: '"production"',
  API_URL: JSON.stringify(process.env.API_URL || 'https://smportalapi/api/ICMPReport/GetGeneralResults'),
  MAPBOX_TOKEN: JSON.stringify(process.env.MAPBOX_TOKEN || '')
}
