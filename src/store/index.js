import { createStore } from 'vuex'
import { projectAuth, projectFirestore, projectStorage } from '@/firebase/config'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import { addDoc, collection, updateDoc, doc, deleteDoc, onSnapshot, setDoc, arrayUnion } from 'firebase/firestore'
import { uploadBytes, getDownloadURL, ref} from 'firebase/storage'
const store = createStore({
  state: {
    user: null,
    users: null,
    friends: null,
    photo: null,
    books: null,
    authIsReady: false
  },
  getters: {
  },
  mutations: {
    setUser(state, payload) {
      state.user = payload
      console.log('user state changed:', state.user)
    },
    setUsers(state, payload) {
      state.users = payload
      console.log('users', state.users)
    },
    setFriends(state, payload) {
      state.friends = payload
    },
    setAuthIsReady(state, payload) {
      state.authIsReady = payload
    },
    setPhoto(state, payload) {
      state.photo = payload
    },
    setBooks(state, payload) {
      state.books = payload
      console.log('books', state.books)
    }
  },
  actions: {
    async signup({commit}, {email, password, displayName}) {
        const res = await createUserWithEmailAndPassword(projectAuth, email, password)
        if (res) {
          commit('setUser', res.user)
          await updateProfile(res.user, {
            displayName: displayName
          })
          
        }
        else {
          throw new Error('Регистрация невозможна!')
        }
    },
    async updateUserProf({commit}, {user, url, name}) {
      await updateProfile(user, {
        photoURL: url,
        displayName: name
      })
    },
    async loginFunc({commit}, {email, password}) {
      const res = await signInWithEmailAndPassword(projectAuth, email, password);
      if (res) {
        commit('setUser', res.user);
      }
      else {
        throw new Error('Авторизация невозможна!')
      }
    },
    async logout({commit}) {
      await signOut(projectAuth);
      commit('setUser', null)     
    },
    async addDb({commit}, {coll, doc}) {
      const dbRef = collection(projectFirestore, coll)
      await addDoc(dbRef, doc)
    },
    getCollection({commit}, {coll, set}) {
      const dbRef = collection(projectFirestore, coll)
      onSnapshot(dbRef, (snapshot) => {
        commit(set, snapshot.docs.map((doc) => ({...doc.data(), id: doc.id})))
      })
    },
    async updateDb({commit}, {coll, id, data}) {
      const docRef = doc(projectFirestore, coll, id);
      await updateDoc(docRef, data)
    },
    async deleteDb({commit}, {coll, id}) {
      const docRef = doc(projectFirestore, coll, id);
      await deleteDoc(docRef)
    },
    async useStorage({commit}, {name, user, file}) {
      let url = '';
      const filePath = `${name}/${user.uid}/${file.name}`
      const storageRef = ref(projectStorage, filePath)
      const res = await uploadBytes(storageRef, file)
      if (res) {
        url = await getDownloadURL(storageRef);
        commit('setPhoto', url)
      }
      else {
        throw new Error('Проблема со Firebase storage!')
      }
    },
    async setBookRate({commit}, {coll, id, data}) {
      const docRef = doc(projectFirestore, coll, id)
      await setDoc(docRef, {
        rated_books: arrayUnion(data)
      }, { merge: true })
    }
  },
  modules: {
  }
})

const unsub = onAuthStateChanged(projectAuth, (user)=> {
  store.commit('setAuthIsReady', true)
  store.commit('setUser', user)
  unsub()
})
export default store