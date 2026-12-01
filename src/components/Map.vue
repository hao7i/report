<template>
  <div class="col-md-9">
    <div
      ref="map"
      class="map" />
  </div>
</template>

<script>
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'

const BEIJING = [39.913818, 116.363625]
const INITIAL_ZOOM = 4
const MAX_ZOOM = 10

const OSM_ATTRIBUTION = 'Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
const MAPBOX_ATTRIBUTION = OSM_ATTRIBUTION + ', Imagery &copy; <a href="https://www.mapbox.com/">Mapbox</a>'

// Mapbox needs a token; fall back to plain OpenStreetMap tiles when none is set
// so the map still renders in a local dev environment.
const MAPBOX_TILES = {
  url: 'https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}',
  options: {
    attribution: MAPBOX_ATTRIBUTION,
    maxZoom: MAX_ZOOM,
    id: 'mapbox/streets-v11',
    tileSize: 512,
    zoomOffset: -1,
    accessToken: process.env.MAPBOX_TOKEN
  }
}

const OSM_TILES = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  options: {
    attribution: OSM_ATTRIBUTION,
    maxZoom: MAX_ZOOM
  }
}

const STATUS_COLORS = {
  ok: '#2e7d32',
  degraded: '#f9a825',
  down: '#c62828'
}
const UNKNOWN_COLOR = '#546e7a'

export default {
  name: 'ReportMap',
  props: {
    results: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      map: null,
      tileLayer: null,
      markers: null
    }
  },
  watch: {
    results () {
      this.renderResults()
    }
  },
  mounted () {
    this.initMap()
    this.renderResults()
  },
  beforeDestroy () {
    if (this.map) {
      this.map.remove()
    }
  },
  methods: {
    initMap () {
      this.map = leaflet.map(this.$refs.map).setView(BEIJING, INITIAL_ZOOM)

      const tiles = process.env.MAPBOX_TOKEN ? MAPBOX_TILES : OSM_TILES
      this.tileLayer = leaflet.tileLayer(tiles.url, tiles.options)
      this.tileLayer.addTo(this.map)

      this.markers = leaflet.layerGroup().addTo(this.map)
    },

    // The ONLY place that reads field names off the API payload. The shape
    // below is an assumption (see mock/results.js); when the real response
    // from ICMPReport/GetGeneralResults is known, this is the one method to
    // adjust - everything downstream works off the normalized object.
    normalizeResult (result) {
      if (!result) {
        return null
      }

      const lat = Number(result.latitude)
      const lng = Number(result.longitude)
      if (!isFinite(lat) || !isFinite(lng)) {
        return null
      }

      return {
        latlng: [lat, lng],
        name: result.name || 'Unnamed site',
        status: result.status || 'unknown',
        avgLatencyMs: result.avgLatencyMs,
        packetLossPct: result.packetLossPct
      }
    },

    popupHtml (site) {
      const rows = [`<strong>${site.name}</strong>`, `Status: ${site.status}`]

      if (site.avgLatencyMs !== null && site.avgLatencyMs !== undefined) {
        rows.push(`Avg latency: ${site.avgLatencyMs} ms`)
      }
      if (site.packetLossPct !== null && site.packetLossPct !== undefined) {
        rows.push(`Packet loss: ${site.packetLossPct}%`)
      }

      return rows.join('<br>')
    },

    renderResults () {
      if (!this.map) {
        return
      }

      this.markers.clearLayers()

      const sites = this.results
        .map(this.normalizeResult)
        .filter((site) => site !== null)

      const skipped = this.results.length - sites.length
      if (skipped > 0) {
        console.warn(`ReportMap: skipped ${skipped} result(s) without usable coordinates`)
      }

      sites.forEach((site) => {
        const color = STATUS_COLORS[site.status] || UNKNOWN_COLOR

        leaflet.circleMarker(site.latlng, {
          color: color,
          fillColor: color,
          fillOpacity: 0.5,
          radius: 10,
          weight: 2
        })
          .bindPopup(this.popupHtml(site))
          .addTo(this.markers)
      })

      if (sites.length > 0) {
        this.map.fitBounds(leaflet.latLngBounds(sites.map((site) => site.latlng)), {
          padding: [40, 40],
          maxZoom: INITIAL_ZOOM + 2
        })
      }
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.map {
  height: 450px;
}
</style>
