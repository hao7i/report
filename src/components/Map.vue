<template>
  <div class="col-md-9">
    <div id="map" class="map"></div>
  </div>
</template>

<script>
import leaflet from 'leaflet';
import '../../node_modules/leaflet/dist/leaflet.css';

export default {
  name: 'Map',
  data () {
    return {
      map: null,
      cities: [],
      tileLayer: null,
      layers: [],
    }
  },
  mounted () {
    this.initMap();
    this.initLayers();
  },
  methods: {
    initMap () {
      this.map = leaflet.map('map').setView([39.913818, 116.363625], 4);
      this.tileLayer = leaflet.tileLayer('https://api.tiles.mapbox.com/v4/{id}/{z}/{x}/{y}.png?access_token=pk.eyJ1Ijoic2hsaTIiLCJhIjoiY2prMHYyNGs4MDNyeDNxbGJ5dHhjeXVkciJ9.Fom8ohiGxJXpBMOvU87CbQ', {
             attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>, Imagery © <a href="https://www.mapbox.com/">Mapbox</a>',
             maxZoom: 10,
             id: 'mapbox.streets',
             accessToken: 'pk.eyJ1Ijoic2hsaTIiLCJhIjoiY2prMHYyNGs4MDNyeDNxbGJ5dHhjeXVkciJ9.Fom8ohiGxJXpBMOvU87CbQ'
           });
      this.tileLayer.addTo(this.map);
      const beijing = leaflet.circleMarker([39.913818, 116.363625], {
              color: 'red',
              fillColor: '#f03',
              fillOpacity: 0.5,
              radius: 20
            }).addTo(this.map).bindPopup("I am a circle.");
      
      this.cities = leaflet.layerGroup([beijing]);

    },
    initLayers () {

    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  .map { height: 450px; }
</style>
