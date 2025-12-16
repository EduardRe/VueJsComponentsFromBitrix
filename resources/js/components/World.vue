<script setup lang="ts">
withDefaults(
    defineProps<{
        text: string;
    }>(),
    {
        text: 'default',
    },
);
</script>

<template>
<span class="">{{text}}</span>
</template>

<style scoped>

</style>