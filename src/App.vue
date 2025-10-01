<template>
 <div class="wrapper">
   <h1> Galeria kotów </h1>
   <button  class="btn1" @click="refresh">Refresh cats</button>


   <catGallery 
   :cats="cats" 
   :loadingCats="loadingCats" 
   @loaded="markLoaded" 
   @select="openModal"/>

   <catModal 
    v-if="showModal"
    :cat="selectedCat"
    @close="closeModal"/> 

  </div>   
</template>

<script>
import {fetchCats} from './services/catService.js';
import catGallery from './components/gallery.vue';
import catModal  from './components/modal.vue';


export default {
  components: { catGallery, catModal},
  name: 'App',
  data() {
    return {
      cats: [],
      loadingCats: [],
      showModal: false,
      selectedCat: null,
    }
  },
  created() {
    this.loadCats();
  },

  methods: {
    async loadCats() {
      try {
        const data= await fetchCats();
        this.cats = data.slice(0,6);
        this.loadingCats = this.cats.map(cat => cat.id);
      } catch (error) {
        console.error("Błąd podczas pobierania danych:", error);
      }
    },
    
    refresh() {
      this.loadCats();
    },
    markLoaded(id) {
      setTimeout(() => {
        this.loadingCats = this.loadingCats.filter(loadingId => loadingId !== id);
      }, 150);
    },
    openModal(cat) {
      this.selectedCat = cat;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.selectedCat = null;
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

.wrapper {
  margin: 0 auto;
  padding: 10px;
}

h1 {
  text-align: center;
  margin-bottom: 5px;
  font-size: 50px;
  font-family: 'Golos Text', sans-serif;
  color: #333;
}
.btn1 {
  width: 30%;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 20px auto;

  font-family: 'Golos Text', sans-serif;
  font-size: 40px;
  text-align: center ;
  

  background-color: white;
  color: black;
  border-radius: 60px;
  border: 3px solid black;
 
  cursor: pointer;
}  
.btn1:hover {
  background-color: #e4e4e4;
  font-size: 44px;
  transition: all 0.3s ease;
}
</style>
