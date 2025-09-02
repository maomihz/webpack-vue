<template lang="pug">
p hello, {{ message }}
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data() {
    return {
      message: "hello, vue1"
    }
  }
})
</script>
