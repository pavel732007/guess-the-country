<script setup lang="ts">
import { ref, type Ref, onMounted } from 'vue'
import { getCountries } from './API/API'
import type { Country } from './API/API'

const countries = ref<Country[]>([])
const queue: Ref<number> = ref(0)
const final: Ref<boolean> = ref(false)
const correctAnswers: Ref<number> = ref(0)

onMounted(async () => {
  for (let i = 0; i < 3; i++) {
    const data = await getCountries()

    if (data) {
      countries.value.push(data)
    }
  }
})


function choice(option: string) {
  const { correctAnswer } = countries.value[queue.value]

  if (correctAnswer === option) {
    countries.value[queue.value].userChoice = true
    correctAnswers.value++;
    queue.value++;
  } else {
    queue.value++;
  }

  if (queue.value >= 3) {
    final.value = true
  }
}


</script>

<template>
  <main class="container">
    <h1 class="title">Угадай страну по флагу</h1>

    <section v-if="countries[queue]">
      <p class="progress">Вопрос {{ queue + 1 }} из 3</p>

      <img class="flag" :src="countries[queue]!.url" alt="Флаг загаданной страны" />

      <div class="options">
        <button v-for="option in countries[queue]!.options" :key="option" type="button" class="option" @click="choice(option)">
          {{ option }}
        </button>
      </div>
    </section>
    <section v-else-if="final">
        Вы ответили правильно на {{ correctAnswers }}
    </section>
    <p v-else class="loading">Поднимаем флаги…</p>
  </main>
</template>

<style scoped>
.container {
  width: min(100% - 32px, 440px);
  margin: auto;
  text-align: center;
}

.card {
  padding: 24px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 8px 0 #b9c8d6, 0 20px 40px #14304a33;
}

.flag {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: contain;
  margin: 1rem 0;
}

.options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.option {
  padding: 16px;
  font: inherit;
  color: #fff;
  background: #2f6fde;
  border: 0;
  border-radius: 12px;
  box-shadow: 0 5px 0 #1d4a9c;
  cursor: pointer;
}

.option:active {
  transform: translateY(5px);
  box-shadow: none;
}
</style>