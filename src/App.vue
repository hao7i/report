<template>
  <div
    id="app"
    class="container">
    <div
      v-if="usingMock"
      class="alert alert-warning">
      Showing mock data &mdash; the report API is unreachable.
    </div>
    <div class="row">
      <report-map :results="results" />
    </div>
  </div>
</template>

<script>
import ReportMap from './components/Map'
import mockResults from './mock/results'

// The report API lives on an internal host, so local dev falls back to mock
// data instead of rendering an empty map. Set to false to see the real
// failure mode.
const USE_MOCK_ON_ERROR = true

export default {
  name: 'App',
  components: {
    ReportMap
  },
  data () {
    return {
      results: [],
      usingMock: false
    }
  },
  created () {
    this.fetchResults()
  },
  methods: {
    fetchResults () {
      this.$http.get(process.env.API_URL)
        .then((response) => {
          if (!Array.isArray(response.data)) {
            // Loud on purpose: the payload shape assumed by Map.normalizeResult
            // is a guess until the real contract is confirmed.
            console.warn('Expected an array of results, got:', response.data)
            return
          }
          this.results = response.data
          this.usingMock = false
        })
        .catch((error) => {
          console.error('Failed to load report results:', error)
          if (USE_MOCK_ON_ERROR) {
            this.results = mockResults
            this.usingMock = true
          }
        })
    }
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
