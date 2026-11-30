<script lang="ts" setup>
import styles from "./ShowBooks.module.css";
import useShowBooks from "@/features/book/showBooks/useShowBooks";

const { bookList, getFile } = useShowBooks();
</script>

<template>
  <div :class="styles.container">
    <input :class="styles.fileInput" type="file" @input="getFile" />
    <div :class="styles.showData">{{ bookList }}</div>
  </div>
</template>
