import { defineStore } from "pinia";

export type Todo = {
    id: number;
    title: string;
    done: boolean;
};

export const useTodoStore = defineStore("todo", {
    state: () => ({
        todos: [] as Todo[],
    }),

    // getters: () => ({
    //     remainingCount(store) {
    //         return store.todos.filter((t) => !t.done).length;
    //     },
    // }),
    getters: {
        remainingCount(store) {
            return store.todos.filter((t) => !t.done).length;
        },
        doneCount(store) {
            return store.todos.filter((t) => t.done).length
        },
    },




    actions: {
        add(title: string) {
            const t = title.trim();
            if (!t) return;
            if (t.length >= 20) {
                alert("２０文字以内");
                return
            }
            this.todos.push({ id: Date.now(), title: t, done: false });
        },
        toggle(id: number) {
            const todo = this.todos.find((t) => t.id === id);
            if (todo) todo.done = !todo.done;
        },
        remove(id: number) {
            this.todos = this.todos.filter((t) => t.id !== id);
        },



    },
});