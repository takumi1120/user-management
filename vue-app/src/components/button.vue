<script setup>
const props = defineProps({
  message: String,
  
})
</script>

<template>
  <button>{{ props.message }}</button>
  
  
</template>