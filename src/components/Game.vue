<script>
export default {
	props: ['title'],
    emits: ['remove', 'details']
}
</script>

<template>
  <li>
    {{ title }}
    <button @click="$emit('remove')">Remove</button>
    <button @click="$emit('details')">Details</button>
    
  </li>
</template>