<script setup lang="ts">
import Hello from "@/components/Hello.vue";
import Test from "@/components/Test.vue";
import Bottom from '@/components/ui/Bottom.vue';
import { computed, ref } from 'vue';

const count = ref(0);

const variantText = [
    'Кликни меня',
    'Ура! У тебя получилось!',
    'Это еще не конец',
    'Скажи, правда затягивает?',
    'Для демонстрации думаю хватит',
    'Все, я устал',
    'Ну серьезно',
    'Сколько можно?',
];

const eventClick = (): void => {
    count.value++;
    if (count.value >= variantText.length) {
        count.value = 0;
    }

}

const textButton = computed(() => {
    return variantText[count.value];
})

</script>

<template>
<div class="flex w-full p-10 flex-col justify-center items-center bg-gray-200 gap-2">
    <Hello/>
    <Test/>
    <Bottom @click="eventClick">{{textButton}}</Bottom>
</div>
</template>

<style scoped>

</style>