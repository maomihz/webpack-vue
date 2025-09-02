<template lang="pug">
div.container.mx-auto
  nav
    h1.text-lg.p-3.bg-blue-800.text-white.
      My Greeting App
  .shadow-md
    greeting(:title='title')
</template>

<script>
import greeting from "./index.vue";

export default {
  data: function() {
    return {
      title: "My awesome Vue title!!!!!"
    }
  },
  components: {
    greeting
  }
}
</script>
