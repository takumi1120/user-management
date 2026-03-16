<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();
const loggedIn = ref(localStorage.getItem("loggedIn") === "true");

function login() {
  localStorage.setItem("loggedIn", "true");
  loggedIn.value = true;
}

function logout() {
  localStorage.setItem("loggedIn", "false");
  loggedIn.value = false;
}

function goTodo() {
  router.push("/todo");
}

</script>

<template>
  <div>
    <h1>Home</h1>

    <p>ログイン状態: {{ loggedIn ? "ON" : "OFF" }}</p>

    <button v-if="!loggedIn" @click="login">ログイン</button>
    <button v-else @click="logout">ログアウト</button>

    <button @click="goTodo">Todoへ移動（ガード確認）</button>
    <h2>ユーザー一覧</h2>
    <router-link
    v-for="id in 100"
    :key="id"
    :to="`/users/${id}`"
    >
{{"ユーザー"+ id }}
</router-link>
  </div>
</template>