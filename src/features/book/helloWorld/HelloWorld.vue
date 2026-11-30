<script setup lang="ts">
import useChangeName from "@/features/book/helloWorld/useHelloWorld";
const { friend, onDisabled, data, changeName } = useChangeName();
</script>

<template>
  <h1>Hello</h1>
  <div v-bind="data">{{ friend }}</div>
  <button @click="changeName" :disabled="onDisabled">修改</button>
  <router-link :to="{ name: 'setting' }">setting</router-link>
</template>
