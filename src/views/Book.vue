<template>
  <div class="main">
    <h2>Книга</h2>
    <div class="book_cont">
        <img :src="book[0].image" class='cover' alt="bookCover">
        <div class="book_details">
            <p>{{book[0].author}}</p>
            <h3>{{book[0].title}}</h3>
            <div class="book_btns">
                <button class="btn">
                    <img src="@/assets/svg/bookMark.svg" alt="bmBook">
                </button>
            </div>
            <div class="book_genres">
            <div class="book_genre" v-for='genre in book[0].genre' :key='genre'>
                <span>{{genre}}</span>
                </div>
            </div>
            <div class="book_grade">
                <p>Выберите оценку:</p>
                <div class="book_stars">
                    <div class="book_star" @click='starClick(index)' v-for='(star, index) in 10' :key='index'>
                    <img src="@/assets/svg/star_unactive.svg" alt="starGrade">
                </div>
                </div>
                <p v-if='error'>{{error}}</p>
            </div>
        </div>
    </div>
  </div>
</template>

<script>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import { deleteField, increment } from 'firebase/firestore';
export default {
    props: ['id'],
    setup(props) {
        const store = useStore();
        const grading = ref(null);
        const updateDataBook = ref(null);
        const updateDataUser = ref(null);
        const userId = ref(null)
        const error = ref(null)
        const book = computed(() => {
            return store.state.books.filter(book => {
                return book.id == props.id
            })
        })
        const addRate = async() => {
                    updateDataBook.value = {
                        total_rating_user: increment(1),
                        total_ratings: increment(grading.value)
                    }
                    try {
                        await store.dispatch('updateDb', {
                        coll: 'books', 
                        id: props.id,
                        data: updateDataBook.value
                    })
                        await store.dispatch('setBookRate', {
                        coll: 'users', 
                        id: userId.value[0].id,
                        data: { 
                        book_id: props.id,
                        rating: grading.value
                        }
                        })
                    }   
                    catch(err) {
                        error.value = err.message
                    }
        }
        const starClick = async(e) => {
            let rated_books = []
            grading.value = e + 1;

            userId.value = store.state.users.filter(user => user.uid == store.state.user.uid)
            if (userId.value[0].rated_books) {
                rated_books = userId.value[0].rated_books.filter(book => {
                return book.book_id !== props.id 
                });
                if (rated_books.length == userId.value[0].rated_books.length) {
                    await addRate()
                }
                else {
                    updateDataUser.value = {
                    book_id: props.id,
                    rating: grading.value
                    }
                    let rate_book = []
                    rate_book = userId.value[0].rated_books.filter(book => {
                        return book.book_id == props.id 
                    });
                    if (grading.value - rate_book[0].rating !== 0) {
                        updateDataBook.value = {
                        total_ratings: increment(grading.value - rate_book[0].rating)
                        }
                        rated_books.push(updateDataUser.value)
                        try {
                            await store.dispatch('updateDb', {
                            coll: 'users',
                            id: userId.value[0].id,
                            data: {
                            rated_books
                            }
                        })
                        await store.dispatch('updateDb', {
                            coll: 'books', 
                            id: props.id,
                            data: updateDataBook.value
                        })
                        }
                        catch(err) {
                            error.value = err.message
                        }
                    }
                    
                }
            }  
            else {
                await addRate()
            } 
        }

        return {
            book,
            starClick,
            grading,
            error
        }
    }

}
</script>

<style lang='scss' scoped>
.book_grade {
    p {
        margin-bottom: 10px;
    }
}
.book_stars {
    display: flex;
    cursor: pointer;
    img {
        width: 28px;
    }
}
h2 {
    margin-bottom: 30px;
}
.book_cont {
    display: flex;
}
.book_btns {
    margin-bottom: 40px;
}
.book_details {
    margin-left: 24px;
    h3 {
        font-family: 'Times New Roman', Times, serif;
        font-size: 48px;
        margin-bottom: 15px;
    }
}
.cover {
    border-radius: 10px;
    width: 212px;
}
.btn {
    img {
        transform: translateX(-1px) translateY(1px);
        filter: invert(0%) sepia(100%) saturate(0%) hue-rotate(66deg) brightness(105%) contrast(105%);
    }
}
.book_genre {
    font-weight: 700;
    border: 1px solid #C4C4C4;
    border-radius: 5px;
    padding: 1px 8px;
    font-size: 14px;
    cursor: pointer;
}
.book_genres {
    display: flex;
    gap: 4px;
    margin-bottom: 40px;
}
</style>