<template>
  <div class="ascii-art">
    <pre>{{ currentArt }}</pre>

    <div class="buttons">
      <button @click="switchArt('small')">小さい版</button>
      <button @click="switchArt('large')">大きい版</button>
      <button @click="switchArt('smile')">笑顔版</button>
      <button @click="switchArt('serious')">真剣版</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const arts = {
  small: `
       ______
     /        \\
    |  O    O  |
    |    __    |
    |   (__)   |
    |  \\__/    |
     \\        /
      \\  __  /
       |    |
       |    |
      /| || |\\
     / | || | \\
    |  | || |  |
    |  | || |  |
    '----''----'
  `,
  large: `
           _______
         /         \\
        |  O     O  |
        |     __    |
        |    (__)   |
        |   \\__/    |
         \\         /
          \\  ___  /
           |     |
        ___|     |___
       /   |     |   \\
      /    |     |    \\
     |     |     |     |
     |     |     |     |
     '-----'     '-----'
       /           \\
      /             \\
     |               |
     '---------------'
  `,
  smile: `
           _______
         /         \\
        |  ^     ^  |
        |     __    |
        |    (__)   |
        |   \\_v_/   |
         \\         /
          \\  ___  /
           |     |
        ___|     |___
       /   |     |   \\
      /    |     |    \\
     |     |     |     |
     |     |     |     |
     '---------------'
  `,
  serious: `
           _______
         /         \\
        |  -     -  |
        |     __    |
        |    (__)   |
        |    ___    |
         \\         /
          \\  ___  /
           |     |
        ___|     |___
       /   |     |   \\
      /    |     |    \\
     |     |     |     |
     |     |     |     |
     '---------------'
  `
};

const currentArt = ref(arts.small);

function switchArt(version: 'small' | 'large' | 'smile' | 'serious') {
  currentArt.value = arts[version];
}
</script>

<style scoped>
.ascii-art {
  font-family: monospace;
  white-space: pre;
  line-height: 1.1;
  font-size: 14px;
  background: #f0f0f0;
  padding: 16px;
  border-radius: 8px;
}

.buttons {
  margin-top: 16px;
}

button {
  margin-right: 8px;
  padding: 6px 12px;
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid #ccc;
  background: #fff;
}

button:hover {
  background: #e0e0e0;
}
</style>