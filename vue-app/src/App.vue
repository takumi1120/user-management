<script setup lang="ts">
import { ref ,computed} from "vue";
type Task = { id: number; title: string; done: boolean };

const tasks = ref<Task[]>([]);
const newTitle = ref("");
let nextId = 1;
const doneCount = computed(() => 
  tasks.value.filter(t => t.done).length
);


function addTask() {
  if (!newTitle.value.trim()) return;
  tasks.value.push({ id: nextId++, title: newTitle.value.trim(), done: false });
  newTitle.value = "";
}

</script>

<template>
  <input v-model="newTitle" placeholder="task title" />
  <button @click="addTask">追加</button>

  <ul>
    <li v-for="t in tasks" NULL="t.id">
      <label>
        <input type="checkbox" v-model="t.done" />
        {{ t.title }}
      </label>
    </li>
  </ul>

  <p>完了したタスク{{doneCount}}</P>
</template>