<template>
    <div class="main">
    <h2>Пользователь</h2>
    <div class="profile_header">
        <div class="profile_left">
            <div class="photo" v-if='user'>
                <img v-if='user[0].photo' :src="user[0].photo" alt="profilePhoto">
            </div>
            <div class="text_info" v-if='user'>
                <h3>{{user[0].name}}</h3>
                <!-- <p>{{user.email}}</p> -->
            </div>
        </div>
        <div class="btn_cont">
            <button @click='handleChange' v-if="!isFriendStatus" class='btn' :class="{work: isProcess}">Добавить!</button>
            <button @click='handleChange(false)' v-if="isFriendStatus == 'accepted'"  class='btn' :class="{work: isProcess}">Удалить!</button>
            <button @click='handleChange' v-if="isFriendStatus == 'cancel'" class='btn' :class="{work: isProcess}">Отменить заявку!</button>
            <button @click='handleChange(false)' v-if="isFriendStatus == 'accept'" class='btn' :class="{work: isProcess}">Отклонить заявку!</button>
            <button @click='handleChange(true)' v-if="isFriendStatus == 'accept'" class='btn' :class="{work: isProcess}">Принять заявку!</button>
            <!-- <button @click='test' class='btn'>Тест!</button> -->
        </div>
       
    </div>
    <p class='error' v-if='error'>{{error}}</p>
  </div>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['uid'],
    setup(props) {
        const store = useStore();
        const users = ref([]);
        const isProcess = ref(false)
        const error = ref(null)
        const getProfileUser = () => {
            store.dispatch('getCollection', {
                coll: 'users',
                set: 'setUsers'
            })
            users.value = store.state.users
            store.dispatch('getCollection', {
                coll: 'friends',
                set: 'setFriends'
            })
        }
        watch(() => store.state.users,
        (newUsers) => {
            users.value = newUsers
        },
        {
            immediate:true
        })
        onMounted(getProfileUser)
        // const test = () => {
        //     console.log(isFriendStatus.value)
        // }
        const handleChange = async(arg) => {
        const friendId = ref(null);
        if (!isFriendStatus.value) {
            isProcess.value = true;
            try {
                await store.dispatch('addDb', {
                coll: 'friends',
                doc: {
                    from: {
                    uid: store.state.user.uid
                },
                to: {
                    uid: props.uid
                },
                status: 'pending'
                }
                })
                error.value = null;
                isProcess.value = false;
                return
            }
            catch(err) {
                error.value = "Невозможно добавить в друзья!";
                console.log(error.message)
                isProcess.value = false;
            }
        }
        if (isFriendStatus.value == 'accept' || isFriendStatus.value == 'accepted') {
            isProcess.value = true;
            if (isFriendStatus.value == 'accept') {
                friendId.value = store.state.friends.filter(fr => {
                return fr.from.uid == props.uid && fr.to.uid == store.state.user.uid && fr.status == 'pending'
                })
                console.log(friendId.value[0].id)
            }
            else if(isFriendStatus.value == 'accepted') {
                friendId.value = store.state.friends.filter(fr => {
                return fr.from.uid == props.uid && fr.to.uid == store.state.user.uid && fr.status == 'accepted'
                 || fr.to.uid == props.uid && fr.from.uid == store.state.user.uid
                })
                console.log(friendId.value[0].id)
            }
            if (arg == false) {
                try{
                    await store.dispatch('deleteDb', {
                    coll: 'friends', 
                    id: friendId.value[0].id
                    })
                    error.value = null
                    isProcess.value = false;
                }
                catch(err) {
                error.value = err.message
                console.log(error.value)
                isProcess.value = false;
                return
            }
            }
            else {
                try {
                    await store.dispatch('updateDb', {
                        coll: 'friends',
                        id: friendId.value[0].id,
                        data: {
                            status: 'accepted'
                        }
                    })
                    error.value = null;
                    isProcess.value = false;
                    return
                }
                catch(err) { 
                    error.value = err.message
                    isProcess.value = false;
                }
            }
            
        }
        if (isFriendStatus.value == 'cancel') {
            isProcess.value = true;
            friendId.value = store.state.friends.filter(fr => {
                return fr.from.uid == store.state.user.uid && fr.to.uid == props.uid && fr.status == 'pending'
            })
            console.log(friendId.value[0].id)
            try {
                await store.dispatch('deleteDb', {
                coll: 'friends', 
                id: friendId.value[0].id
                })
                error.value = null
                isProcess.value = false;
                return
                }
                catch(err) {
                error.value = err.message
                console.log(error.value)
                isProcess.value = false;
            }
        }
        }
        const user = computed(() => {
            if (users.value) {
                return users.value.filter(u => {
                return u.uid == props.uid
            })
            }
        })
        const isFriendStatus = computed(() => {
            if (store.state.friends) {
                for (const fr of store.state.friends) {
                    if (fr.to.uid == store.state.user.uid && fr.from.uid == props.uid && fr.status == 'accepted' 
                    || fr.from.uid == store.state.user.uid && fr.to.uid == props.uid && fr.status == 'accepted') {
                        return 'accepted';
                    }
                    if (fr.to.uid == store.state.user.uid && fr.from.uid == props.uid && fr.status == 'pending') {
                        return 'accept' 
                    }
                    if (fr.from.uid == store.state.user.uid && fr.to.uid == props.uid && fr.status == 'pending') {
                        return 'cancel' 
                    }
                }
            }
        })
        return {
            isProcess, handleChange, user, isFriendStatus, error
        }
    }
}
</script>

<style lang='scss' scoped>
.work {
    cursor: not-allowed;
    opacity: .8;
}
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
</style>