<template>
  <div class="app">
    <Login v-if='!isLogin' @changeWindow='changeWindow'/>
    <Signup v-if='isLogin' @changeWindow='changeWindow'/>
  </div>
</template>
<script>
import Login from '@/components/login.vue';
import Signup from '@/components/signup.vue'
import { ref } from 'vue';
export default {
    name: 'Authorization',
    components: {
    Login,
    Signup
  },
  setup() {
    const isLogin = ref(false)
    const changeWindow = (el) => {
      isLogin.value = el;
    }
    return {
      isLogin, changeWindow
    }
  }
}
</script>

<style scoped>
.app {
  display: flex;
  margin: 0 auto;
  margin-top: -150px;
}
</style>
