<template>
<router-link v-if='friendName' :to="{name: 'Friend', params: {uid:friendName.uid}}">
  <div class="friend_cont" v-if='friendName'>
    <div class="photo">
        <img v-if='friendName.photo' :src="friendName.photo" alt="profilePhoto">
    </div>
    <h3>{{friendName.name}}</h3>
  </div>
</router-link>
</template>

<script>
import { onMounted, ref } from 'vue';
import { useStore } from 'vuex';
export default {
    props: ['friend'],
    setup(props) {
        const friendName = ref();
        const store = useStore()

        const checkNames = () => {
            store.dispatch('getCollection', {
                coll: 'users',
                set: 'setUsers'
            })
            friendName.value = store.state.users.filter(fn => {
                if (store.state.user.uid == props.friend.from.uid) {
                    return fn.uid == props.friend.to.uid
                }
                else {
                    return fn.uid == props.friend.from.uid
                }
            })
            friendName.value = {
                name: friendName.value[0].name,
                photo: friendName.value[0].photo,
                uid: friendName.value[0].uid
            }
        }
        onMounted(checkNames)
        return {
            friendName
        }
    }

}
</script>

<style lang='scss' scoped>
    h3, span {
        font-size: 24px;
    }
    .friend_cont {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        h3 {
            margin-left: 40px;
        }
    }
    .photo {
        width: 60px;
        height: 60px;
        background-color: black;
        border-radius: 50%;
        img {
            border-radius: 50%;
            object-fit: cover;
            width: 60px;
            height: 60px;
        }
    }
</style>