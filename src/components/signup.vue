<template>
  <div class="login wrapper">
    <form class="left-side" @submit.prevent="handleSignup">
    <h1 class='title'>Регистрация</h1>
    <p class='subtitle'>Пожалуйста, введите ваши данные!</p>
    <p class='error' v-if='error'>{{error}}</p>
    <div class="InputCont">
      <MyInput placeholder='Имя' type='text' v-model='displayName' required/>
      <img src="@/assets/svg/face.svg" alt="face" class='icon_input'>
    </div>
    <div class="InputCont">
      <MyInput placeholder='Почта' type='email' v-model='login' required/>
      <img src="@/assets/svg/mail.svg" alt="mail" class='icon_input'>
    </div>
    <div class="InputCont" style='margin-bottom: 45px;'>
      <MyInput placeholder='Пароль' type='password' v-model='password' required/>
      <img src="@/assets/svg/password.svg" alt="pass" class="icon_input">
    </div>
    
    <div class="button">
      <MyButton>Зарегистрироваться<img src="@/assets/svg/arrow_btn.svg" alt="arrow"></MyButton> 
    </div>
    <div class="info">
      <p>
        Есть аккаунт?
      </p>
      <p>
        <span @click='changeWindow'>Войди сейчас!</span>
      </p>
    </div>
    </form>
  </div>
</template>
<script>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
export default {
  setup(props, {emit}) {
    const login = ref('');
    const password = ref('');
    const displayName = ref('');

    const isActive = ref(false);
    const error = ref(null);

    const store = useStore();
    const router = useRouter();

    const handleSignup = async() => {
      try {
        await store.dispatch('signup', {
        email: login.value, 
        password: password.value,
        displayName: displayName.value
      })
      await store.dispatch('addDb',{
      coll: 'users', 
      doc: {
        uid: store.state.user.uid,
        name: displayName.value
      }
      })
      router.push('/')
      }
      catch(err) {
        error.value = err.message
      }
      
    }
    const changeWindow = () => {
      isActive.value != isActive.value;
      emit('changeWindow', isActive.value)
    }
    return {
      login, password, displayName, changeWindow, isActive, handleSignup, error
    }
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/index';
.title {
  font-size: $subtitle-font-size;
  margin-bottom: 10px;
}
.login .subtitle {
  font-size: $bookchapter-font-size;
  color: $text_unactive;
  margin-bottom: 40px;
} 
.login {
  overflow-y: hidden;
  height: 100vh;
  padding: 0px;
  max-width: 1600px;
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  
  .left-side {
    max-width: 458px;
    margin: 0 auto;
  }
  .button {
    button {
      display: flex;
      align-items: center;
      margin-bottom: 40px;
      img {
        margin-left: 10px;
        width: 13px;
      }
    }
  }
  .info {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid $icon_unactive;
    padding-top: 34px;
    p{ 
      font-size: $bookchapter-font-size;
    }
    span {
      cursor: pointer;
      color: $btn-color;
    }
  }
  .InputCont {
    position: relative;
    margin-bottom: 26px;
    input {
      width: 400px;
    }
    input::placeholder {
        color: $text-unactive;
      }
    img {
      position: absolute;
      left: 13px;
      top: 12px;
    }
  }
}
.left-side {
  display: flex;
  flex-direction: column;
}
</style>
