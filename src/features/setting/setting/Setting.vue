<script setup lang="ts">
import { usePing } from "./usePing";

const { data, loading, ping } = usePing();
</script>

<template>
  <button :disabled="loading" @click="ping">ping</button>
  <pre>Data: {{ data }}</pre>
</template>
