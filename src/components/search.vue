<template>
<div class="search">
    <h2>Поиск</h2>
    <div class="searchConts">
    <div class="friends">
    <div class="searchCont" v-for='fr in friends' :key='fr.id'>   
        <SearchFriendOne @click='hideSearchBar' v-if='friends.length' :friend="fr"/>
    </div>
    </div>
    <div class="books">
        <div class="searchCont" v-for='book in books' :key='book.id'>
        <SearchBookOne @click='hideSearchBar' :book="book"/>
    </div>
    </div>
  </div>
  </div>
</template>

<script>
import SearchFriendOne from '@/components/searchFriendOne.vue';
import SearchBookOne from '@/components/searchBookOne.vue';
import { ref } from 'vue';
export default {
    props: ['friends', 'books'],
    setup(props, {emit}) {
        const hideInfo = ref(false)
        const hideSearchBar = () => {
            console.log(hideInfo.value)
            hideInfo.value = true   
            console.log(hideInfo.value)
            emit('hideSearch', hideInfo.value)
        }
        return {
            hideSearchBar
        }
    },
    components: {
        SearchFriendOne,
        SearchBookOne
    }
}
</script>

<style lang='scss' scoped>
    .search {
        min-height: 100%;
        margin-bottom: 100%;
    }
    h2 {
        margin-bottom: 20px;
    }
    .friends, .books {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
    }
    .searchCont {
        margin-bottom: 20px;
    }
    .books {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        width: 100%;
        gap: 10px 20px;
    }
    .book {
        // margin: 0 auto;
        max-width: 200px;
    }
</style>