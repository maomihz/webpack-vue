import Vue from 'vue';
import App from './App.vue';
import "tailwindcss/tailwind.css"

var app = new Vue({
    el: '#app',
    render: createElement => createElement(App)
});
