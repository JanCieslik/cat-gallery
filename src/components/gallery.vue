<template>
    <div class="gallery">
    <div v-for="cat in cats" :key="cat.id">
      <img class="cat-image"
      :src = "cat.url"
      @load="$emit('loaded', cat.id)"
      :class="{'loading': loadingCats.includes(cat.id)}"
      @click="$emit('select', cat)"/>
    </div>
   </div>
</template>

<script>
export default {
    name: 'catGallery',
    props: {    
        cats: {
            type: Array,
            required: true
        },
        loadingCats: {
            type: Array,
            required: true
        }
    }
}
</script>

<style scoped>
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 50px;
}
img {
  width: 400px;
  height: 400px;
  object-fit: cover;
}
img:hover {
  transform: scale(1.02);
  transition: transform 0.3s ease;
}

.loading {
  opacity: 0.5;
}

</style>

