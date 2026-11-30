<script lang="ts" setup>
import { useSseCommunication } from "@/features/setting/communicate/useCommunicate";

const { messages, streaming, error, start, stop } = useSseCommunication();
// const { messages, streaming, error, listRef, start, stop } = useSseCommunication();
</script>

<template>
  <section class="sse">
    <div class="actions">
      <button class="primary" :disabled="streaming" @click="start">
        {{ streaming ? "接收中…" : "开始接收" }}
      </button>
      <button :disabled="!streaming" @click="stop">停止</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <ul ref="listRef" class="list">
      <li v-for="(item, index) in messages" :key="index">{{ item }}</li>
      <li v-if="!messages.length" class="placeholder">
        点击「开始接收」后，服务端推送的数据会出现在这里
      </li>
    </ul>
  </section>
</template>

<style scoped src="./style.css"></style>
