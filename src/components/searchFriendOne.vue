<template>
<div class="friend_cont">
    <router-link v-if='friendName' :to="{name: 'Friend', params: {uid:friendName.uid}}">
  <div class="friend" v-if='friendName'>
    <div class="photo">
        <img v-if='friendName.photo' :src="friendName.photo" alt="profilePhoto">
    </div>
    <h3>{{friendName.name}}</h3>
    </div>
</router-link>
  <span @click='addFriend(friend)'><strong class='plus'>+</strong></span>
</div>
  <p class='error' v-if='error'>{{error}}</p>
</template>

<script>
import { onMounted, ref } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['friend'],
    setup(props) {
        const docDb = ref(null)
        const store = useStore();
        const error = ref('');

        const checkBeforeAdd = ref([])
        const friendName = ref();
        
        const checkNames = () => {
            store.dispatch('getCollection', {
                coll: 'users',
                set: 'setUsers'
            })
            friendName.value = store.state.users.filter(fn => {
                return fn.uid == props.friend.uid
            })
            friendName.value = {
                name: friendName.value[0].name,
                photo: friendName.value[0].photo,
                uid: friendName.value[0].uid
            }
        }
        onMounted(checkNames)


        
        
        const addFriend = async(fr) => {
            store.dispatch('getCollection', {
                coll: 'friends',
                set: 'setFriends' 
            })
            checkBeforeAdd.value = store.state.friends;
            console.log(checkBeforeAdd.value)
            checkBeforeAdd.value.forEach(elem => {
                if (elem.from.uid === store.state.user.uid && elem.to.uid === fr.uid ) {
                    error.value = 'Нельзя отправить, вы уже отправили запрос!'
                }
                if (elem.from.uid === fr.uid && elem.to.uid === store.state.user.uid) {
                    error.value = 'Нельзя отправить, у вас уже есть запрос от него!'
                }
                if (elem.from.uid == store.state.user.uid && elem.to.uid == fr.uid && elem.status === 'accepted' || 
                elem.to.uid == store.state.user.uid && elem.from.uid == fr.uid && elem.status === 'accepted') {
                    error.value = 'Вы уже друзья!'
                }
            })
            if (!error.value) {
                docDb.value = {
                from: {
                    uid: store.state.user.uid
                },
                to: {
                    uid: fr.uid
                },
                status: 'pending'
            }
            try {
                await store.dispatch('addDb', {
                coll: 'friends',
                doc: docDb.value
            })
            error.value = null;
            }
            catch(err) {
                error.value = "Невозможно добавить в друзья!";
                console.log(error.message)
            }
            }
            
        }
        return {
            friendName, checkNames, addFriend, error
        }
    }

}
</script>

<style lang='scss' scoped>
    h3, span {
        font-size: 24px;
    }
    .friend, .friend_cont {
        display: flex;
        align-items: center;
        h3 {
            margin-left: 40px;
        }
    }
    .friend_cont {
        margin-bottom: 15px;
    }
    .photo {
        width: 60px;
        height: 60px;
        background-color: black;
        border-radius: 50%;
        img {
            border-radius: 50%;
        }
    }
</style>