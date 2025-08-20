<template>
    <div class="navbar">
        <div class="nav">
    <div class="menu">
        <div class="top-side">
            <div class="icon">
                <img src="@/assets/svg/logo.svg" alt="logo">
            </div>
            <div class="icons" v-if='user'>
                <router-link to="/" class='routerNav'>
                    <img class='navIcon' src="@/assets/svg/menuBook.svg" alt="menuIc">
                </router-link>
                <router-link to="/" class='routerNav'>
                    <img class='navIcon' src="@/assets/svg/notes.svg" alt="notes">
                </router-link>
                <router-link to="/" class='routerNav'>
                    <img class='navIcon' src="@/assets/svg/bookMark.svg" alt="bookMark">
                </router-link>
                <router-link to="/friends" class='routerNav'>
                    <img class='navIcon' src="@/assets/svg/people.svg" alt="people">
                </router-link>
                <router-link to="/" class='routerNav'>
                    <img class='navIcon' src="@/assets/svg/settings.svg" alt="settings">
                </router-link>
            </div>
        </div>
        <div class="bot-side" v-if='user'>
            <router-link to='/profile'>
            <div class="photo_border">
                <div class="photo">
                    <img :src="user.photoURL" alt="profilePhoto">
                </div>
                <!-- <div class="photo">
                </div> -->
            </div>
            </router-link>
            <span @click='handleLogout'>
                <img class='navIcon' src="@/assets/svg/logout.svg" alt="logout">
            </span>
        </div>
        <div class="bot-side isUser" v-else>
            <span @click='handleLogin'>
                <img class='navIcon' src="@/assets/svg/login.svg" alt="login">
            </span>
        </div>
    </div>
        </div>
        <div class="navbar_Myside">
            <div class="nav_main">
            <h1 v-if='user'>Моя доска</h1>
            <div class="inputCont">
            <MyInput v-model='searchQ' type='text' placeholder='Ищите книги, авторов, друзей...'/>
            <img src="@/assets/svg/search.svg" alt="search">
            </div>
            <div class="friendsCont">
            <div class="friends" v-if='user'>
                <div v-for='oneFr in navbarFriends' :key='oneFr' class="friend" >
                    <PhotoFriend :friend="oneFr" :users='results'/>
                </div>
            </div>
            <div class="plus" @click='focusFriend'>+</div>
            </div>
        </div>
        <Search @hideSearch='hideSearch' :friends='sortedFriends' :books='sortedBooks' v-if='searchQ'/>
        </div>
    
    
    </div>
    
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue';
import { useStore } from 'vuex'
import { useRouter } from 'vue-router';
import Search from '@/components/search.vue'
import PhotoFriend from '@/components/photoFriend.vue'

export default {
    components: {
        Search,
        PhotoFriend
    },
    setup() {
        const store = useStore();
        const router = useRouter();
        const error = ref(null);

        const searchQ = ref('')
        const results = ref([]);
        const friends = ref([]);
        const books = ref([]);

        const getFriendsFromDb = () => {
            try {
                store.dispatch('getCollection', {
                coll: 'users',
                set: 'setUsers'
                })
                results.value = store.state.users
                store.dispatch('getCollection', {
                coll: 'friends',
                set: 'setFriends'
                })
                friends.value = store.state.friends
                store.dispatch('getCollection', {
                coll: 'books',
                set: 'setBooks'
                })
                books.value = store.state.books;
            }
            catch(err) {
                error.value = 'Мы не смогли обработать данные!'
            }
        }
        watch(
            [() => store.state.users, () => store.state.friends, () => store.state.books],
            ([newUsers, newFriends, newBooks]) => {
            results.value = newUsers;
            friends.value = newFriends;
            books.value = newBooks;
        },
        { immediate: true }
        );
        onMounted(getFriendsFromDb)
        const sortedFriends = computed(() => {
            if (searchQ.value && results.value) {
                return results.value.filter(friend => {
                    return friend.name.toLowerCase().includes(searchQ.value.toLowerCase().trim()) && friend.uid !== store.state.user.uid
                })
            }
            else {
                return results.value
            }
        })
        const sortedBooks = computed(() => {
            if (searchQ.value && books.value) {
                return books.value.filter(book => {
                    return book.title.toLowerCase().includes(searchQ.value.toLowerCase().trim())
                })
            }
            else {
                return books.value
            }
        })
        const navbarFriends = computed(() => {
            if (friends.value) {
                return friends.value.filter(fr => fr.to.uid == store.state.user.uid &&  fr.status == 'accepted' || fr.from.uid == store.state.user.uid &&  fr.status == 'accepted') 
            }
        })
        const hideSearch = (e) => {
            searchQ.value = ''
            console.log(e)
        }
        const handleLogin = () => {
            router.push('/login')
        }

        const focusFriend = () => {
            router.push('/friends')
        }

        const handleLogout = async() => {
            searchQ.value = ''
            router.push('/')
            try {
                await store.dispatch('logout')
                error.value = null
                router.push('/login')
            }
            catch(err) {
                error.value = 'Выход невозможен!'
            }
            
        }
        return {
            hideSearch,
            sortedBooks,
            navbarFriends,
            focusFriend,
            sortedFriends,
            searchQ,
            friends,
            results,
            handleLogout,
            handleLogin,
            user: computed(() => store.state.user)
        }
    }
}
</script>

<style lang='scss' scoped>
@import '@/styles/index';
.navbar {
    display: inline;
}
.nav {
    display: flex;
    position: fixed;
    left: 0px;
    top: 0px;
    overflow-y:hidden;
    height: 100vh;
    margin-right: 129px;
    width: 129px;
}
.router-link-active {
    img {
        filter: grayscale(100%);
       filter: invert(14%) sepia(96%) saturate(10410%) hue-rotate(258deg) brightness(75%) contrast(122%)
    }
}
.navbar_Myside {
    margin-left: 129px;
    padding: 0 40px 0 20px;
}
.nav_main {
    width: 100%;
}
.menu {
    width: 100%;
    display: flex;
    height: 100%;
    flex-direction: column;
    align-items: center;
    padding: 25px 17px 50px 17px;
    justify-content: space-between;
}
.top-side, .bot-side {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.bot-side {
    margin-bottom: 50px;
}
.icon {
    width: 70px;
    margin-bottom: 80px;
    img {
        display: flex;
        align-items: center;
    }
}
.icons {
    display: flex;
    flex-direction: column;
    .routerNav {
        margin-bottom: 40px;
    }
    .routerNav:last-child {
        margin-bottom: 0px;
    }
}
.navIcon {
    width: 40px;
    cursor: pointer;
}
.photo {
    position: absolute;
    bottom: 5px;
    left: 5px;
    max-width: 81px;
    max-height: 81px;
    border-radius: 50%;
    background: gray;
    img {
        filter: none;
        object-fit: cover;
        border-radius: 50%;
        height: 81px;
        width: 81px;
    }
}
.photo_border {
    cursor: pointer;
    position: relative;
    width: 91px;
    height: 91px;
    border-radius: 50%;
    border: 2px solid #E38660;
    margin-bottom: 50px;
}
.main {
    display: flex;
    flex-direction: column;
    margin-left: 129px;
}
.nav_main {
    display: flex;
    width: 100%;
    margin-top: 21px;
    margin-right: 37px;
    margin-bottom: 58px;
    align-items: center;
    justify-content: space-between;
    input {
        width: 450px;
    }
    .friendsCont {
        display: flex;
        align-items: center;
        font-size: 22px;
        
        .friends {
        display: flex;
    }
    .friend {
        width: 60px;
        height: 60px;
        background: gray;
        border-radius: 50%;
        border: 3px solid white;
        transform: translateX(15px);
    }
    .friend:nth-child(1) {
        transform: translateX(50px);
        z-index: 4;
    }
    .friend:nth-child(2) {
        transform: translateX(30px);
        z-index: 3;
    }
    .friend:nth-child(3) {
        transform: translateX(10px);
        z-index: 2;
    }
    }
    
}
.inputCont {
    position: relative;
    img {
        position: absolute;
        top: 13px;
        left: 12px;
    }
}
</style>