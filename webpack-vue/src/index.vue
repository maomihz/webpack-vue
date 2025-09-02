<template lang="pug">
  .p-3.bg-gray-200#app-box(@mousedown="clicks++")
    h3.text-lg {{ title }}
    p.text-green-700 {{ message }}
    .px-3.py-3.select-none
      p Clicks:
        span.p-1.rounded-md.bg-blue-300.font-bold {{ clicks }}
      p Clicks Remain:
        span.p-1.rounded-md.bg-blue-300.font-bold {{ clicksRemain }}
      .my-2
        button.rounded-md.text-white.bg-gray-500.px-3.py-1.mr-1(@mousedown.stop="reset()") Reset
        button.rounded-md.text-black.bg-green-300.px-3.py-1.mr-1(@mousedown.stop="cheat()") Cheat
      h3.text-red-500 {{ clickMessage }}
    .shadow
      .px-3.py-2
        label(for="message") Type a sentence here:
      input.block.rounded.px-3.py-3.w-full.border.border-gray-400#message(v-model="message")
</template>

<script>
export default {
  props: {
    title: {
      default: 'Welcome to my Vue component!'
    },
    message: {
      default: 'My awesome Vue message'
    }
  },
  data: function() {
    return {
      clicks: 0,
      clicksRequired: 20,
      currentMessage: undefined,
      clickMessages: [
        {
          test: 1,
          message: "You found the secret message! Keep clicking to talk with me."
        },
        {
          test: 5,
          message: "Feeling great clicking?"
        },
        {
          test: 10,
          message: "Impressive! Keep going!"
        },
        {
          test: 15,
          message: "5 more clicks to go!"
        },
        {
          test: 20,
          message: "What?? You actually did it! You clicked so many times!!!"
        },
        {
          test: 30,
          message: "You really don't need to click that many times. Rest is important."
        },
        {
          test: 40,
          message: "Are you still going? When will you stop?"
        },
        {
          test: 50,
          message: "OK, you just won't stop, right? I'll watch you go then."
        },
        {
          test: 60,
          message: "Hmm... Just tell me... How many times more are you going to click?"
        },
        {
          test: 70,
          message: "Sorry I'm getting a little tired. If you want to keep clicking then go ahead."
        },
        {
          test: 80,
          message: "You really are making a history right now."
        },
        {
          test: 90,
          message: "I really got to go. Maybe I'll watch you click 10 more times, and then I'll leave."
        },
        {
          test: 100,
          message: "You really have the patience and endurance. Good luck, But I need to go now. Keep going if you want, but remember, don't push yourself too hard."
        },
        {
          test: 200,
          message: "At this point you are probably cheating. If you really clicked that many times, then you should leave the computer and find a well paid job."
        }
      ]
    }
  },
  computed: {
    clicksRemain: function() {
      return Math.max(0, this.clicksRequired - this.clicks);
    },
    clickMessage: function() {
      let msgFiltered = this.clickMessages.filter(cond => this.clicks >= cond.test)
      if (msgFiltered.length > 0) {
        this.currentMessage = undefined;
        return msgFiltered[msgFiltered.length - 1].message;
      }

      if (this.currentMessage) {
        return this.currentMessage;
      }
    }
  },
  methods: {
    reset: function() {
      this.clicks = 0;
      this.currentMessage = "Reset? Starting over feels great."
    },
    cheat: function() {
      this.clicks += 5;
    }
  }
}
</script>
