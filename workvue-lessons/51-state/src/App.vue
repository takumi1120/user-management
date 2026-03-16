<script setup lang="ts">
import { ref, watch, onMounted } from "vue"
import { useTodoStore } from "./stores/todoStore"
import { useUiStore } from "./stores/uiStore"

const store = useTodoStore()
const uiStore = useUiStore()

const input = ref("")
const dark = ref(false)

function addTodo() {
  if (!input.value.trim()) return
  store.add(input.value)
  input.value = ""
}

function toggleDark() {
  dark.value = !dark.value
}

onMounted(() => {
  const saved = localStorage.getItem("todos")
  if (saved) {
    store.todos = JSON.parse(saved)
  }
})

watch(
  () => store.todos,
  (todos) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  },
  { deep: true }
)
</script>

<template>
  <main :class="['app', { dark }]">
    <div class="card">

      <div class="header">
        <h1>✨ Pinia Todo</h1>
        <button class="theme" @click="toggleDark">
          {{ dark ? "☀️" : "🌙" }}
        </button>
      </div>

      <div class="input-area">
        <input
          v-model="input"
          placeholder="What do you need to do?"
          @keyup.enter="addTodo"
        />
        <button class="add" @click="addTodo">Add</button>
      </div>

      <div class="toolbar">

        <div class="filters">
          <button
            :class="{ active: uiStore.filter === 'all' }"
            @click="uiStore.setFilter('all')"
          >
            All
          </button>

          <button
            :class="{ active: uiStore.filter === 'active' }"
            @click="uiStore.setFilter('active')"
          >
            Active
          </button>

          <button
            :class="{ active: uiStore.filter === 'done' }"
            @click="uiStore.setFilter('done')"
          >
            Done
          </button>
        </div>

        <div class="stats">
          <span>Remaining {{ store.remainingCount }}</span>
          <span>Done {{ store.doneCount }}</span>
        </div>

      </div>

      <transition-group name="todo">
        <div
          class="todo"
          v-for="t in uiStore.filteredTodos"
          :key="t.id"
        >
          <input
            type="checkbox"
            :checked="t.done"
            @change="store.toggle(t.id)"
          />

          <span :class="{ done: t.done }">
            {{ t.title }}
          </span>

          <button class="delete" @click="store.remove(t.id)">
            ✕
          </button>
        </div>
      </transition-group>

    </div>
  </main>
</template>

<style scoped>

.app {
  min-height: 100vh;
  background: linear-gradient(135deg,#667eea,#764ba2);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: system-ui;
}

.app.dark {
  background: linear-gradient(135deg,#1e1e1e,#000);
}

.card {
  background: white;
  width: 420px;
  padding: 28px;
  border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}

.app.dark .card {
  background: #1e1e1e;
  color: white;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.theme {
  border: none;
  font-size: 18px;
  background: transparent;
  cursor: pointer;
}

.input-area {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.input-area input {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.add {
  background: #42b883;
  border: none;
  padding: 10px 14px;
  border-radius: 6px;
  color: white;
  cursor: pointer;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  margin: 16px 0;
}

.filters button {
  margin-right: 6px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}

.filters button.active {
  background: #42b883;
  color: white;
}

.todo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
}

.todo span {
  flex: 1;
}

.done {
  text-decoration: line-through;
  opacity: 0.6;
}

.delete {
  border: none;
  background: #ff5f5f;
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
}

/* animation */

.todo-enter-active,
.todo-leave-active {
  transition: all .3s ease;
}

.todo-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.todo-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

</style>