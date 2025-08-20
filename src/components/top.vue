<template>
  <div class="books_top">
    <h2>Топ 10 книг в России</h2>
    <div class="books_collection" ref='scrollElem'>
      <div class="book_collection" v-for="book in books" :key="book.id">
        <span>{{book.rank}}</span>
        <img class='cover' :src="book.cover">
        <div @click='book.bookmark = !book.bookmark' class="bookmark">
          <img v-if='!book.bookmark' src="@/assets/svg/bm_save.svg" alt="bm_save">
          <img v-else src="@/assets/svg/bm_add.svg" alt="bm_add">
        </div>
      </div>
    </div>
    <button @click='scrollRight' :disabled='isScrolling' v-if='scrollPosition != 2' class='scroll'>
      <img src="@/assets/svg/arrow_btn.svg" alt="btn_Scroll">
    </button>
    <button @click='scrollLeft' :disabled='isScrolling' v-if='scrollPosition != 0' class='scroll scrollReverse'>
      <img src="@/assets/svg/arrow_btn.svg" alt="btn_Scroll">
    </button>
  </div>
  <div class="genreCont">
  <h2>Изучи различные жанры</h2>
  <div class="genresCloud" v-if='genres'>
    <div class="genres" v-for='genre in genres' :key='genre'>
      <a class='genre'>{{genre}}</a>
    </div>
  </div>
  </div>
</template>

<script>
import { computed, onMounted, ref, watch } from "vue";
import { useStore } from 'vuex';
export default {
  setup() {
    const isBMAdd = ref(false)
    const scrollElem = ref(null)
    const scrollPosition = ref(0)
    const isScrolling = ref(false)
    const scrollTick = 550

    const store = useStore()
    const genres = computed(() => {
      const resultGenre = []
      if (store.state.books) {
        store.state.books.forEach(book => {
        book.genre.forEach(genr => {
          resultGenre.push(genr)
        }) 
      })
      return [...new Set(resultGenre)]
      }
    })

    const test = () => [
      console.log(genres.value)
    ]
    const scrollRight = () => {
      isScrolling.value = true;
      scrollPosition.value = 1;
      scrollElem.value.scrollLeft += scrollTick;
      if(scrollElem.value.scrollLeft >= 
      scrollElem.value.scrollWidth 
      - scrollElem.value.clientWidth 
      - scrollTick) 
      {
        scrollPosition.value = 2
      }
      setTimeout(() => {
        isScrolling.value = false
      }, 350)
    }
    const scrollLeft = () => {
      isScrolling.value = true;
      scrollPosition.value = 1;
      scrollElem.value.scrollLeft -= scrollTick;
      if( scrollElem.value.scrollLeft <= scrollTick) {
        scrollPosition.value = 0
      }
      setTimeout(() => {
        isScrolling.value = false
      }, 350)
    }
    // const books = store.state.books
    const books = ref([
      {
        id: 1,
        title: "To Kill a Mockingbird",
        cover: "https://avatars.mds.yandex.net/i?id=e6b5d9a77495b01f0563071eb40079da_l-8275467-images-thumbs&n=13",
        rank: 1,
        bookmark: false
      },
      {
        id: 2,
        title: "1984",
        cover: "https://smallcity.su/upload/iblock/217/217f50e1a4a4fbb8da329da1a30ee849.jpg",
        rank: 2,
        bookmark: false
      },
      {
        id: 3,
        title: "The Great Gatsby",
        cover: "https://cdn1.ozone.ru/s3/multimedia-j/6022118635.jpg",
        rank: 3,
        bookmark: false
      },
      {
        id: 4,
        title: "One Hundred Years of Solitude",
        cover: "https://avatars.mds.yandex.net/get-mpic/5268943/img_id7709569097812591961.jpeg/orig",
        rank: 4,
        bookmark: false
      },
      {
        id: 5,
        title: "Moby Dick",
        cover: "https://avatars.mds.yandex.net/i?id=74881358c215d60e09b2d9823f0a9bdc_l-5079356-images-thumbs&n=13",
        rank: 5,
        bookmark: false
      },
      {
        id: 6,
        title: "Pride and Prejudice",
        cover: "https://avatars.mds.yandex.net/i?id=084dde2740acc8f894bbca30cf8411d5_l-5234843-images-thumbs&n=13",
        rank: 6,
        bookmark: false
      },
      {
        id: 7,
        title: "War and Peace",
        cover: "https://avatars.mds.yandex.net/i?id=0701cc3f2900e21466008b619660a5c2f2a5690e-10869844-images-thumbs&n=13",
        rank: 7,
        bookmark: false
      },
      {
        id: 8,
        title: "The Catcher in the Rye",
        cover: "https://cdn1.ozone.ru/s3/multimedia-r/6467713503.jpg",
        rank: 8,
        bookmark: false
      },
      {
        id: 9,
        title: "The Brothers Karamazov",
        cover: "https://cdn1.ozone.ru/s3/multimedia-l/6033265605.jpg",
        rank: 9,
        bookmark: false
      },
      {
        id: 10,
        title: "Crime and Punishment",
        cover: "https://avatars.mds.yandex.net/i?id=188ae0f513f39778b131620e7a302028_l-4360535-images-thumbs&n=13",
        rank: 10,
        bookmark: false
      },
    ]);
    return {
        genres, test, isScrolling, books, isBMAdd, scrollRight, scrollLeft, scrollElem, scrollPosition
    }
  },
};
</script>

<style lang='scss' scoped>
.genreCont {
  h2 {
    margin-bottom: 34px;
  }
}
.genresCloud {
  display: grid;
  max-width: 533px;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px 20px;
  .genres {
    margin: 0 auto;
    cursor: pointer;
  }
}
.books_top {
    max-width: 1350px;
    position: relative;
    .scroll {
      position: absolute;
      right: 30px;
      top: 45%;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      background: none;
      backdrop-filter: blur(10px);
      img {
        transform: translateX(1px) translateY(2px);
      }
    }
    .scrollReverse {
      left: 30px;
      right: none;
      img {
        transform: rotate(180deg) translateX(2px) translateY(-2px);
      }
    }
}
.books_collection {
    display: flex;
    overflow-x: hidden;
    overflow-y:hidden;
    scroll-behavior: smooth;
    .book_collection {
        display: flex;
        position: relative;
        align-items: center;
        font-size: 200px;
        font-weight: 900;
        span {
            transform: translateX(30px);
            z-index: -1;
        }
        .bookmark {
          position: absolute;
          display: flex;
          align-items: flex-start;
          right: 10px;
          top: 15px;
          height: 100%;
          img {
            width: 50px;
          }
        }
        
    }
    .book_collection:first-child {
        .cover {
            margin: 30px 0;
            transform: rotate(-10deg) scale(1.08);
        }
        span {
            color: #f7d263;
        }   
    }
    .book_collection:nth-child(2) {
        span {
            color: #cdc5c2;
        }
    }
    .book_collection:nth-child(3) {
        span {
            color: #b87333;
        }
    }
    
}
</style>