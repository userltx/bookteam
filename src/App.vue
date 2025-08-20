<template>
  <div class="app">
    <Navbar/>
    <router-view></router-view>
  </div>
</template>
<script>
import Navbar from '@/components/navbar.vue'
export default {
  components: {
    Navbar
  }
}
</script>

<style lang="scss">
@import '@/styles/index';
.cover {
  min-width: 212px;
  min-height: 328px;
  border-radius: 30px;
  max-height: 328px;
  }
.profile_header, .profile_left {
    display: flex;
    align-items: center;
}
.profile_header {
    justify-content: space-between;
    margin-bottom: 30px;
}
.text_info {
    h3 {
        margin-bottom: 6px;
    }
}
</style>
