<script setup lang="ts">
import { usePropsDataStore } from '@/stores/propsData.ts';

const props = usePropsDataStore()
// Обращаться можно так
// props.props.test
// Или так
// props.get('test')
</script>

<template>
<div>
    <h2 class="text-yellow-700">Я тестовый компонент</h2>
    <h2 class="text-yellow-700">{{props.props.test}}</h2>
    <h2 class="text-yellow-700">{{props.get('test2')}}</h2>
</div>
</template>

<style scoped>

</style>