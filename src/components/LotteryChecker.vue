<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { LotteryNumber, PrizeResult } from '../types/lottery'
import { checkLotteryNumbers } from '../services/lotteryApi'

interface NumberEntry {
  number: string
  amount: number
}

const currentNumber = ref<string>('')
const currentAmount = ref<number>(20)
const entries = ref<NumberEntry[]>([])
const results = ref<PrizeResult[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

const isValidNumber = computed(() => /^\d{5}$/.test(currentNumber.value.trim()))
const isValidAmount = computed(() => currentAmount.value > 0 && currentAmount.value <= 1000)
const canAddEntry = computed(() => isValidNumber.value && isValidAmount.value)

const totalBet = computed(() => 
  entries.value.reduce((sum, entry) => sum + entry.amount, 0)
)

const totalPrizes = computed(() => 
  results.value.reduce((sum, result) => sum + result.prizeAmount, 0)
)

const netProfit = computed(() => 
  results.value.reduce((sum, result) => sum + result.netProfit, 0)
)

const addEntry = () => {
  if (!canAddEntry.value) return
  
  const number = currentNumber.value.trim()
  
  const existingIndex = entries.value.findIndex(e => e.number === number)
  if (existingIndex >= 0 && entries.value[existingIndex]) {
    entries.value[existingIndex].amount = currentAmount.value
  } else {
    entries.value.push({
      number,
      amount: currentAmount.value
    })
  }
  
  currentNumber.value = ''
  currentAmount.value = 20
  error.value = null
  
  // Comprobar automáticamente
  checkNumbers()
}

const removeEntry = (index: number) => {
  entries.value.splice(index, 1)
  
  // Si quedan números, recomprobar automáticamente
  if (entries.value.length > 0) {
    checkNumbers()
  } else {
    // Si no quedan números, limpiar resultados
    results.value = []
    error.value = null
  }
}

const checkNumbers = async () => {
  if (entries.value.length === 0) {
    error.value = 'Por favor, agrega al menos un número'
    return
  }

  loading.value = true
  error.value = null
  results.value = []

  try {
    const lotteryNumbers: LotteryNumber[] = entries.value.map(entry => ({
      number: entry.number,
      serie: null,
      amountBet: entry.amount
    }))

    results.value = await checkLotteryNumbers(lotteryNumbers)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error al consultar los resultados'
  } finally {
    loading.value = false
  }
}

const setQuickAmount = (amount: number) => {
  currentAmount.value = amount
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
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

// Configurar comprobación automática cada 5 minutos
let autoCheckInterval: number | null = null
const AUTO_CHECK_INTERVAL = 5 * 60 * 1000 // 5 minutos en milisegundos

onMounted(() => {
  // Iniciar comprobación automática
  autoCheckInterval = window.setInterval(() => {
    if (entries.value.length > 0 && !loading.value) {
      console.log('🔄 Comprobación automática cada 5 minutos')
      checkNumbers()
    }
  }, AUTO_CHECK_INTERVAL)
})

onUnmounted(() => {
  // Limpiar el intervalo cuando el componente se desmonte
  if (autoCheckInterval !== null) {
    clearInterval(autoCheckInterval)
  }
})
</script>

<template>
  <div class="lottery-checker">
    <div class="checker-card">
      <div class="input-section">
        <h3>➕ Agregar Número</h3>
        <div class="input-row">
          <div class="input-group">
            <label for="number">Número (5 dígitos)</label>
            <input
              id="number"
              v-model="currentNumber"
              type="text"
              maxlength="5"
              placeholder="12345"
              :disabled="loading"
              @keypress.enter="addEntry"
            />
          </div>
          <div class="input-group">
            <label for="amount">Importe jugado</label>
            <input
              id="amount"
              v-model.number="currentAmount"
              type="number"
              min="0.01"
              max="1000"
              step="0.01"
              :disabled="loading"
              @keypress.enter="addEntry"
            />
          </div>
          <button 
            @click="addEntry" 
            :disabled="!canAddEntry || loading"
            class="add-button"
          >
            ➕ Agregar
          </button>
        </div>
        <div class="quick-amounts">
          <span class="quick-label">Importes rápidos:</span>
          <button @click="setQuickAmount(3)" class="quick-btn">3€ Papeleta</button>
          <button @click="setQuickAmount(20)" class="quick-btn">20€ Décimo</button>
          <button @click="setQuickAmount(10)" class="quick-btn">10€ Medio</button>
          <button @click="setQuickAmount(5)" class="quick-btn">5€ Cuarto</button>
        </div>
      </div>

      <div v-if="entries.length > 0" class="entries-section">
        <div class="entries-header">
          <h3>📋 Números para Comprobar</h3>
          <div class="total-bet">
            Total jugado: <strong>{{ formatCurrency(totalBet) }}</strong>
          </div>
        </div>
        <div class="entries-table">
          <div class="table-header">
            <div class="col-number">Número</div>
            <div class="col-amount">Importe</div>
            <div class="col-actions">Acciones</div>
          </div>
          <div 
            v-for="(entry, index) in entries" 
            :key="index"
            class="table-row"
          >
            <div class="col-number">
              <span class="number-badge">{{ entry.number }}</span>
            </div>
            <div class="col-amount">{{ formatCurrency(entry.amount) }}</div>
            <div class="col-actions">
              <button 
                @click="removeEntry(index)" 
                class="remove-btn"
                :disabled="loading"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      </div>

      <button 
        v-if="entries.length > 0"
        @click="checkNumbers" 
        :disabled="loading"
        class="check-button"
      >
        <span v-if="loading">🔄 Comprobando...</span>
        <span v-else>🎲 Comprobar {{ entries.length }} Número{{ entries.length > 1 ? 's' : '' }}</span>
      </button>

      <div v-if="error" class="error-message">
        ⚠️ {{ error }}
      </div>

      <div v-if="results.length > 0" class="results-section">
        <div class="results-header">
          <h2>📊 Resultados</h2>
          <div class="summary-cards">
            <div class="summary-card">
              <div class="summary-label">Total Jugado</div>
              <div class="summary-value">{{ formatCurrency(totalBet) }}</div>
            </div>
            <div class="summary-card">
              <div class="summary-label">Total Premios</div>
              <div class="summary-value prize">{{ formatCurrency(totalPrizes) }}</div>
            </div>
            <div class="summary-card" :class="netProfit >= 0 ? 'positive' : 'negative'">
              <div class="summary-label">Balance</div>
              <div class="summary-value">{{ formatCurrency(netProfit) }}</div>
            </div>
          </div>
        </div>
        
        <div class="results-table">
          <div class="table-header">
            <div class="col-number">Número</div>
            <div class="col-bet">Jugado</div>
            <div class="col-prize">Premio</div>
            <div class="col-profit">Beneficio</div>
            <div class="col-status">Estado</div>
          </div>
          <div 
            v-for="result in results" 
            :key="result.number"
            :class="['table-row', result.hasPrize ? getPrizeClass(result.prizeDescription) : 'no-prize']"
          >
            <div class="col-number">
              <span class="number-badge">{{ result.number }}</span>
            </div>
            <div class="col-bet">{{ formatCurrency(result.amountBet) }}</div>
            <div class="col-prize">
              <strong>{{ formatCurrency(result.prizeAmount) }}</strong>
            </div>
            <div class="col-profit" :class="result.netProfit >= 0 ? 'positive' : 'negative'">
              {{ formatCurrency(result.netProfit) }}
            </div>
            <div class="col-status">
              <span v-if="result.hasPrize" class="status-badge prize">
                {{ result.prizeDescription }}
              </span>
              <span v-else class="status-badge no-prize">
                Sin premio
              </span>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="!loading && !error && entries.length === 0" class="info-box">
        <p>ℹ️ <strong>Instrucciones:</strong></p>
        <ul>
          <li>Introduce el número de 5 dígitos de tu décimo o papeleta</li>
          <li>Indica cuánto has jugado (décimo completo 20€, papeleta ~3€, compartido según corresponda)</li>
          <li>Agrega todos tus números y presiona "Comprobar"</li>
          <li>El sorteo se celebra el 22 de diciembre a las 9:00h</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lottery-checker {
  width: 100%;
  max-width: 1200px;
}

.checker-card {
  background: white;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.input-section {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #f0f0f0;
}

.input-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1.2rem;
}

.input-row {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 1rem;
  align-items: end;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #2c3e50;
}

.input-group input {
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.input-group input:focus {
  outline: none;
  border-color: #667eea;
}

.input-group input[type="number"] {
  font-family: 'Courier New', monospace;
}

.add-button {
  padding: 0.75rem 1.5rem;
  white-space: nowrap;
}

.quick-amounts {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.quick-label {
  font-size: 0.875rem;
  color: #7f8c8d;
  margin-right: 0.5rem;
}

.quick-btn {
  padding: 0.4rem 0.8rem;
  font-size: 0.875rem;
  background: #f0f0f0;
  color: #2c3e50;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quick-btn:hover {
  background: #667eea;
  color: white;
  transform: none;
}

.entries-section {
  margin-bottom: 1.5rem;
}

.entries-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.entries-header h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #2c3e50;
}

.total-bet {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.95rem;
}

.entries-table,
.results-table {
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: grid;
  grid-template-columns: 2fr 1fr auto;
  background: #f8f9fa;
  padding: 0.75rem 1rem;
  font-weight: 600;
  font-size: 0.875rem;
  color: #2c3e50;
  border-bottom: 2px solid #e0e0e0;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr 1fr auto;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #f0f0f0;
  align-items: center;
  transition: background 0.2s ease;
}

.table-row:hover {
  background: #f8f9fa;
}

.table-row:last-child {
  border-bottom: none;
}

.number-badge {
  background: #667eea;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  font-family: 'Courier New', monospace;
  font-weight: 600;
  font-size: 1.1rem;
}

.remove-btn {
  padding: 0.4rem 0.8rem;
  font-size: 1rem;
  background: #ff6b6b;
  border: none;
  cursor: pointer;
}

.remove-btn:hover {
  background: #ff5252;
}

.check-button {
  width: 100%;
  font-size: 1.1rem;
  padding: 1rem;
  margin-bottom: 1.5rem;
}

.results-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #f0f0f0;
}

.results-header {
  margin-bottom: 2rem;
}

.results-header h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
  text-align: center;
  font-size: 1.8rem;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.summary-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  border: 2px solid #e0e0e0;
}

.summary-card.positive {
  background: linear-gradient(135deg, #a8e6cf, #dcedc1);
  border-color: #a8e6cf;
}

.summary-card.negative {
  background: linear-gradient(135deg, #ffcccc, #ffe0e0);
  border-color: #ffcccc;
}

.summary-label {
  font-size: 0.875rem;
  color: #7f8c8d;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  font-weight: 600;
}

.summary-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: #2c3e50;
}

.summary-value.prize {
  color: #27ae60;
}

.results-table .table-header {
  grid-template-columns: 1.5fr 1fr 1.2fr 1fr 2fr;
}

.results-table .table-row {
  grid-template-columns: 1.5fr 1fr 1.2fr 1fr 2fr;
}

.col-profit.positive {
  color: #27ae60;
  font-weight: 600;
}

.col-profit.negative {
  color: #c0392b;
  font-weight: 600;
}

.status-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
}

.status-badge.prize {
  background: #27ae60;
  color: white;
}

.status-badge.no-prize {
  background: #95a5a6;
  color: white;
}

.table-row.prize-gordo {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
}

.table-row.prize-segundo {
  background: linear-gradient(135deg, #c0c0c0, #e8e8e8);
}

.table-row.prize-tercero {
  background: linear-gradient(135deg, #cd7f32, #e8a87c);
}

.table-row.prize-cuarto,
.table-row.prize-quinto {
  background: linear-gradient(135deg, #4ecdc4, #44a3b3);
  color: white;
}

.table-row.prize-cuarto .status-badge.prize,
.table-row.prize-quinto .status-badge.prize {
  background: rgba(255, 255, 255, 0.3);
  color: white;
}

.table-row.prize-other {
  background: linear-gradient(135deg, #a8e6cf, #dcedc1);
}

.table-row.no-prize {
  background: #f8f9fa;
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

@media (max-width: 992px) {
  .input-row {
    grid-template-columns: 1fr;
  }
  
  .add-button {
    width: 100%;
  }
  
  .summary-cards {
    grid-template-columns: 1fr;
  }
  
  .results-table .table-header,
  .results-table .table-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .results-table .table-header > div,
  .results-table .table-row > div {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .results-table .table-header > div::before,
  .results-table .table-row > div::before {
    content: attr(data-label);
    font-weight: 600;
  }
}

@media (max-width: 768px) {
  .checker-card {
    padding: 1.5rem;
  }
  
  .entries-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .table-header {
    display: none;
  }
  
  .table-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 1rem;
  }
}
</style>
