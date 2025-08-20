<template>
    <img v-if='friendPhoto' :src="friendPhoto" alt="photoFr">
</template>

<script>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['friend', 'users'],
    setup(props) {
        const friendPhoto = ref('')
        const store = useStore();
        const checkPhoto = () => {
            if (props.friend && props.users) {
            const newUsers = ref([])
            newUsers.value = props.users.filter(res => {
            if (props.friend.from.uid == store.state.user.uid) {
                return res.uid == props.friend.to.uid
            } 
            if (props.friend.to.uid == store.state.user.uid) {
                return res.uid == props.friend.from.uid
            }}
            )
            friendPhoto.value = newUsers.value[0].photo
            }
        }
        onMounted(checkPhoto)
        return { 
            friendPhoto
        }
    }

}
</script>

<style lang='scss' scoped>
img {
filter: none;
border-radius: 50%;
width: 60px;
height:60px
}
</style>