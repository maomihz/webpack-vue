import Vue, { VNode } from 'vue';
import App from './App.vue'

let app = new Vue({
  el: '#app',
  render: function(h): VNode {
    return <App />
  },
});
