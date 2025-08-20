<template>
  <div class="book">
    <router-link :to='{name: "Book", params: {id: book.id, book: book}}'>
      <img class='cover' :src="book.image" alt="bookCover">
    </router-link>
      <p>{{book.author}}</p>
    <router-link :to='{name: "Book", params: {id: book.id}}'>
      <h3>{{book.title}}</h3>
    </router-link>
  </div>
</template>

<script>
export default {
    props: ['book']
}
</script>

<style lang='scss' scoped>
.book {
    img {
        filter: none;
        border-radius: 10px;
        margin-bottom: 10px;
    }
}
</style>