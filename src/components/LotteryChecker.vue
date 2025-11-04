<script setup lang="ts">
import { ref, computed } from 'vue'
import type { LotteryNumber, PrizeResult } from '../types/lottery'
import { checkLotteryNumbers } from '../services/lotteryApi'

const numbers = ref<string>('')
const results = ref<PrizeResult[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

const numbersList = computed(() => {
  return numbers.value
    .split(/[\s,;]+/)
    .map(n => n.trim())
    .filter(n => /^\d{5}$/.test(n))
})

const isValidInput = computed(() => numbersList.value.length > 0)

const checkNumbers = async () => {
  if (!isValidInput.value) {
    error.value = 'Por favor, introduce números de 5 dígitos válidos'
    return
  }

  loading.value = true
  error.value = null
  results.value = []

  try {
    const lotteryNumbers: LotteryNumber[] = numbersList.value.map(num => ({
      number: num,
      serie: null
    }))

    results.value = await checkLotteryNumbers(lotteryNumbers)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error al consultar los resultados'
  } finally {
    loading.value = false
  }
}

const formatPrize = (amount: number) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const getPrizeClass = (prize: string) => {
  if (prize.includes('Gordo')) return 'prize-gordo'
  if (prize.includes('Segundo')) return 'prize-segundo'
  if (prize.includes('Tercero')) return 'prize-tercero'
  if (prize.includes('Cuarto')) return 'prize-cuarto'
  if (prize.includes('Quinto')) return 'prize-quinto'
  return 'prize-other'
}
</script>

<template>
  <div class="lottery-checker">
    <div class="checker-card">
      <div class="input-section">
        <label for="numbers">
          <strong>Introduce tus números</strong>
          <span class="help-text">Números de 5 dígitos separados por espacios, comas o saltos de línea</span>
        </label>
        <textarea
          id="numbers"
          v-model="numbers"
          placeholder="Ejemplo: 12345, 67890, 11111"
          rows="4"
          :disabled="loading"
        ></textarea>
        <div v-if="numbersList.length > 0" class="numbers-preview">
          <span class="badge" v-for="num in numbersList" :key="num">{{ num }}</span>
        </div>
      </div>

      <button 
        @click="checkNumbers" 
        :disabled="!isValidInput || loading"
        class="check-button"
      >
        <span v-if="loading">🔄 Comprobando...</span>
        <span v-else>🎲 Comprobar Números</span>
      </button>

      <div v-if="error" class="error-message">
        ⚠️ {{ error }}
      </div>

      <div v-if="results.length > 0" class="results-section">
        <h2>📊 Resultados</h2>
        <div class="results-grid">
          <div 
            v-for="result in results" 
            :key="result.number"
            :class="['result-card', result.hasPrize ? getPrizeClass(result.prizeDescription) : 'no-prize']"
          >
            <div class="result-number">{{ result.number }}</div>
            <div v-if="result.hasPrize" class="result-prize">
              <div class="prize-name">{{ result.prizeDescription }}</div>
              <div class="prize-amount">{{ formatPrize(result.prizeAmount) }}</div>
            </div>
            <div v-else class="no-prize-text">Sin premio</div>
          </div>
        </div>
      </div>

      <div v-else-if="!loading && !error" class="info-box">
        <p>ℹ️ <strong>Información:</strong></p>
        <ul>
          <li>El sorteo de la Lotería de Navidad se celebra el 22 de diciembre</li>
          <li>Los resultados se actualizan en tiempo real durante el sorteo</li>
          <li>Puedes introducir múltiples números para comprobar</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lottery-checker {
  width: 100%;
  max-width: 900px;
}

.checker-card {
  background: white;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.input-section {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.75rem;
  color: #2c3e50;
}

.help-text {
  display: block;
  font-size: 0.875rem;
  color: #7f8c8d;
  font-weight: normal;
  margin-top: 0.25rem;
}

textarea {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  resize: vertical;
  transition: border-color 0.3s ease;
}

textarea:focus {
  outline: none;
  border-color: #667eea;
}

.numbers-preview {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.badge {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: 'Courier New', monospace;
}

.check-button {
  width: 100%;
  font-size: 1.1rem;
  padding: 1rem;
  margin-bottom: 1.5rem;
}

.error-message {
  background: #fee;
  color: #c33;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #c33;
  margin-bottom: 1rem;
}

.info-box {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #2196f3;
  color: #1976d2;
}

.info-box ul {
  margin: 0.5rem 0 0 1.5rem;
}

.info-box li {
  margin: 0.5rem 0;
}

.results-section {
  margin-top: 2rem;
}

.results-section h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
  text-align: center;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.result-card {
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  transition: transform 0.3s ease;
}

.result-card:hover {
  transform: translateY(-4px);
}

.result-number {
  font-size: 2rem;
  font-weight: 700;
  font-family: 'Courier New', monospace;
  margin-bottom: 0.75rem;
}

.prize-name {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.prize-amount {
  font-size: 1.5rem;
  font-weight: 700;
}

.no-prize {
  background: #f5f5f5;
  color: #7f8c8d;
  border: 2px solid #e0e0e0;
}

.no-prize-text {
  color: #95a5a6;
  font-style: italic;
}

.prize-gordo {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  color: #c7900c;
  box-shadow: 0 8px 24px rgba(255, 215, 0, 0.3);
}

.prize-segundo {
  background: linear-gradient(135deg, #c0c0c0, #e8e8e8);
  color: #666;
  box-shadow: 0 8px 24px rgba(192, 192, 192, 0.3);
}

.prize-tercero {
  background: linear-gradient(135deg, #cd7f32, #e8a87c);
  color: #8b4513;
  box-shadow: 0 8px 24px rgba(205, 127, 50, 0.3);
}

.prize-cuarto, .prize-quinto {
  background: linear-gradient(135deg, #4ecdc4, #44a3b3);
  color: white;
  box-shadow: 0 8px 24px rgba(78, 205, 196, 0.3);
}

.prize-other {
  background: linear-gradient(135deg, #a8e6cf, #dcedc1);
  color: #2d5f3f;
  box-shadow: 0 8px 24px rgba(168, 230, 207, 0.3);
}

@media (max-width: 768px) {
  .checker-card {
    padding: 1.5rem;
  }
  
  .results-grid {
    grid-template-columns: 1fr;
  }
}
</style>
