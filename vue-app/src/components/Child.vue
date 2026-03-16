<script setup>
const props = defineProps({
  message: String,
})
const emit = defineEmits(["notify"])

function send(){
    emit("notify",props.message)
}
</script>


<template>
  <p>{{ props.message }}</p>
  <button @click="send">親に通知</button>
  
</template>