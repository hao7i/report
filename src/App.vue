<template>
  <div id="app" class="container">
    <div class="row">
      <Map />
    </div>
  </div>
</template>

<script>
import Map from './components/Map'
console.log(window.localStorage)
export default {
  name: 'App',
  created () {
    const api = 'https://smportalapi/api/ICMPReport/GetGeneralResults';
    this.$http.get(api).then((response) => {
      console.log(response.data);
    });
  },
  components: {
    Map,
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
}
</style>
