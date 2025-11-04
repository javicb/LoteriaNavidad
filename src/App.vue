<script setup lang="ts">
import LotteryChecker from './components/LotteryChecker.vue'
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🎄 Lotería de Navidad 2025 🎄</h1>
      <p class="subtitle">Comprueba tus décimos en tiempo real</p>
    </header>
    <main>
      <LotteryChecker />
    </main>
    <footer class="app-footer">
      <p>Datos oficiales de Loterías y Apuestas del Estado</p>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.subtitle {
  margin: 0.5rem 0 0 0;
  font-size: 1.1rem;
  opacity: 0.95;
}

main {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 2rem 1rem;
  background: linear-gradient(to bottom, #f8f9fa, #e9ecef);
}

.app-footer {
  background: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem;
  font-size: 0.9rem;
}

.app-footer p {
  margin: 0;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .app-header h1 {
    font-size: 1.8rem;
  }
  
  .subtitle {
    font-size: 1rem;
  }
}
</style>
