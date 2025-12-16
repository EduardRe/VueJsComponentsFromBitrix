<script setup lang="ts">
defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<template>
    <button class="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-700 duration-200 hover:cursor-pointer"
        @click="$emit('click', $event)">
        <slot>Я кнопка</slot>
    </button>
</template>

<style scoped>

</style>