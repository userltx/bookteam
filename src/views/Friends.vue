<template>
<div class="main">
    <div class="main_active">
    <h2>Список друзей</h2>
    <div class="myFr">
        <h3>Друзья</h3>
        <div class="grid_column">
            <div class="grid_elem" v-for='fr in myFriends' :key="fr.id">
                <FriendOne :friend="fr"/>
                <div class="btn_friends">
                    <span @click='removeApp(fr)' class='btn_span'>Удалить</span>
                </div>
            </div>
        </div>
    </div>
    <div class="allFr">
        <h3>Заявки</h3>
        <div class="grid_column">
            <div class="grid_elem" v-for='fr in allFriends' :key="fr.id">
                <FriendOne :friend="fr"/>
                <div class="btn_friends">
                    <span @click='addFriend(fr)' class='btn_span'>Принять</span>
                    <span @click='removeApp(fr)' class='btn_span'>Отклонить</span>
                </div>
            </div>
        </div>
    </div>
    </div>
    <!-- <div class="main_pass">
        <h2>У вас нет друзей и запросов!</h2>
    </div> -->
</div>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue';
import { useStore } from 'vuex'
import FriendOne from '@/components/friendOne.vue'
export default {
    components: {
        FriendOne
    },
    setup() {
        const store = useStore();
        const error = ref(null);
        const friends = ref([]);
        const loadFriends = () => {
                store.dispatch('getCollection', {
                coll: 'friends',
                set: 'setFriends'
            })
            friends.value = store.state.friends   
        }
        watch(() => store.state.friends,
        (newFriends) => {
            friends.value = newFriends
        },
        {
            immediate:true
        })
        onMounted(loadFriends)
        const addFriend = async(fr) => {
            try {
                await store.dispatch('updateDb', {
                coll: 'friends',
                id: fr.id,
                data: {
                    status: 'accepted'
                }
            })
            error.value = null;
            }
            catch(err) {
                error.value = err.message
                console.log(error.value)
            }
        }
        const removeApp = async(fr) => {
            try{
                await store.dispatch('deleteDb', {
                    coll: 'friends', 
                    id: fr.id
                })
                error.value = null
            }
            catch(err) {
                error.value = err.message
                console.log(error.value)
            }
        }
        const allFriends = computed(() => {
            if (friends.value) {
                return friends.value.filter(fr => fr.to.uid == store.state.user.uid  &&  fr.status ==  'pending')
            }
        }) 
        const myFriends = computed(() => {
            if (friends.value) {
                return friends.value.filter(fr => fr.to.uid == store.state.user.uid && fr.status == 'accepted' || fr.from.uid == store.state.user.uid && fr.status == 'accepted')
            }
        }) 
        return {
            removeApp, addFriend, allFriends, myFriends
        }
    }
 }
</script>

<style lang='scss' scoped>
    h2 {
        margin-bottom: 30px;
    }
    .allFr, .myFr {
        h3 {
            margin-bottom: 20px;
        }
    }
    .grid_column {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        .grid_elem {
            display: flex;
            align-items: center;
            margin-right: 40px;
            .grid_elem:last-child {
                margin-right: 0;
            }
            span {
                font-size: 18px;
            }
            .btn_friends {
                margin-left: 40px;
                transform: translateY(-9px);
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                .plus {
                margin: 0 15px 0 0;
                }
                span {
                    width: 100%;
                    text-align: center;
                    margin-bottom: 10px;
                }
            }
            
            
        }
    }
</style>