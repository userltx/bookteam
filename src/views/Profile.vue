<template>
  <div class="main">
    <h2>Профиль</h2>
    <div class="profile_header">
        <div class="profile_left">
            <div class="photo" v-if='user'>
                <img v-if='user.photoURL' :src="user.photoURL" alt="profilePhoto">
            </div>
            <div class="text_info" v-if='user'>
                <h3>{{user.displayName}}</h3>
                <p>{{user.email}}</p>
            </div>
        </div>
        <button @click='handleChange' class='btn'>Редактировать!</button>
    </div>
    <form>
        <div class="input_cont">
            <h4>Имя:</h4>
            <MyInput v-model="nameInput" placeholder='Ваше имя...' type='text'/>
            <img src="@/assets/svg/name_profile.svg" alt="nameImg">
        </div>
        <div class="input_cont">
            <h4>Фото:</h4>
            <MyInput @input="handlePhoto" type='file'/>
            <img src="@/assets/svg/photo_profile.svg" alt="photoImg">
        </div>
    </form>
    <p class='error' v-if='error'>{{error}}</p>
  </div>
</template>

<script>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
export default {
    setup() {
        const nameInput = ref('');
        const file = ref(null)
        const error = ref('');

        const types = ['image/jpeg', 'image/png'];

        const store = useStore()


        const handlePhoto = (e) => {
            const selected = e.target.files[0];
            console.log(selected.type)
            if(selected && types.includes(selected.type)) {
                file.value = selected
                error.value = null;
            }
            else {
                file.value = null;
                error.value = 'Выберите другой тип данных!'
            }
        }
        const handleChange = async() => {
            if(file.value) {
                try {
                    const userId = ref('')
                    store.dispatch('getCollection', {
                        coll: 'users',
                        set: 'setUsers'
                    })
                    userId.value = store.state.users.filter(user => {
                        return user.uid == store.state.user.uid
                    })
                    console.log(userId.value[0].id)
                    await store.dispatch('useStorage', {
                        name: 'imageProfile',
                        user: store.state.user,
                        file: file.value
                    })
                    await store.dispatch('updateUserProf', {
                        user: store.state.user,
                        url: store.state.photo,
                        name: nameInput.value
                    })
                    await store.dispatch('updateDb', {
                        coll: 'users',
                        id: userId.value[0].id,
                        data: {
                            name: nameInput.value,
                            photo: store.state.photo
                        }

                    })
                    error.value = null
                    console.log('it is success!')
                }
                catch(err) {
                    error.value = err.message
                }
            }
            else {
                error.value = 'У вас нет загруженного фото!'
            }
        }
        return {
            handleChange,
            handlePhoto,
            error,
            nameInput,
            user: computed(() => store.state.user)
        }
    }

}
</script>

<style lang='scss' scoped>
h2 {
    margin-bottom: 30px;
}
.photo {
    width: 94px;
    height: 94px;
    background: gray;
    border-radius: 50%;
    margin-right: 22px;
    img {
        border-radius: 50%;
        width: 94px;
        height: 94px;
        object-fit: cover;
    }
}
.input_cont {
    position: relative;
    height: 100%;
    margin-right: 30px;
    
    img {
        position: absolute;
        margin: 0 auto;
        left: 10px;
        top: 56%;
    }
    input {
        height: 20px;
        width: 95%;
    }
}
form {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px 30px;
    h4 {
        margin-bottom: 12px;
    }
}
</style>