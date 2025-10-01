<template>
    <div class="modal" @click.self="$emit('close')">
    <div class="modal-content">
      <span class="close" @click="$emit('close')">&times;</span>
      <img :src="cat.url" style="width:100%">
    </div>
    </div>
</template>

<script>
export default {
    name: 'catModal',
    props: {
        cat: {
            type: Object,
            required: true
        }
    }
}
</script>

<style scoped> 

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  position: relative;
  background: white;
  padding: 30px;
  border-radius: 5px;
  max-width: 90%;
  max-height: 90%;
  overflow: auto;
}
.modal-content img {
  width: 100%;
  height: auto;
  border-radius: 10px;
}

.close {
  position: absolute;
  top: 5px;
  right: 5px;
  font-size: 30px;
  color: rgb(0, 0, 0);
  cursor: pointer;
}
.close:hover {
  font-size: 35px;
}
</style>