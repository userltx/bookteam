<template>
  <div class="login wrapper">
    <form class="left-side" @submit.prevent="handleLogin">
    <h1 class='title'>Авторизация</h1>
    <p class='subtitle'>Пожалуйста, введите ваши данные!</p>
    <p class='error'>{{error}}</p>
    <div class="InputCont">
      <MyInput placeholder='Почта' type='email' v-model='login'/>
      <img src="@/assets/svg/mail.svg" alt="mail" class='icon_input'>
    </div>
    <div class="InputCont" style='margin-bottom: 45px;'>
      <MyInput placeholder='Пароль' type='password' v-model='password'/>
      <img src="@/assets/svg/password.svg" alt="pass" class="icon_input">
    </div>
    <div class="button">
      <MyButton>Войти<img src="@/assets/svg/arrow_btn.svg" alt="arrow"></MyButton> 
    </div>
    <div class="info">
      <p>
        Ещё нет аккаунта?
      </p>
      <p>
        <span @click='changeWindow'>Зарегистрируйся сейчас!</span>
      </p>
    </div>
    </form>
  </div>
</template>
<script>
import { ref } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
export default {
  setup(props, {emit}) {
    const login = ref('');
    const password = ref('');
    const isActive = ref(true);
    const error = ref(null);

    const router = useRouter();
    const store = useStore();

    const handleLogin = async() => {
      try {
        await store.dispatch('loginFunc', {
          email: login.value,
          password: password.value
        })
        router.push('/')
        error.value = null;
      }
      catch(err) {
        error.value = 'Ошибка авторизации!';
      }

    }

    const changeWindow = () => {
      isActive.value != isActive.value;
      emit('changeWindow', isActive.value)
    }
    return {
      login, password, changeWindow, handleLogin, error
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
