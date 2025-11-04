import type { LotteryNumber, PrizeResult, LotteryApiResponse } from '../types/lottery'

const API_BASE_URL = 'https://www.loteriasyapuestas.es/servicios/buscadorSorteos'

// Año del sorteo de Navidad
const NAVIDAD_YEAR = 2025

/**
 * Comprueba los números de lotería contra la API oficial
 */
export async function checkLotteryNumbers(numbers: LotteryNumber[]): Promise<PrizeResult[]> {
  const results: PrizeResult[] = []

  for (const lotteryNum of numbers) {
    try {
      const result = await checkSingleNumber(lotteryNum.number, lotteryNum.amountBet)
      results.push(result)
    } catch (error) {
      results.push({
        number: lotteryNum.number,
        amountBet: lotteryNum.amountBet,
        hasPrize: false,
        prizeAmount: 0,
        prizeDescription: 'Error al consultar',
        netProfit: -lotteryNum.amountBet
      })
    }
  }

  return results
}

/**
 * Consulta un único número en la API
 */
async function checkSingleNumber(number: string, amountBet: number): Promise<PrizeResult> {
  try {
    // Construir URL para la API de Loterías y Apuestas del Estado
    const url = `${API_BASE_URL}?numero=${number}&anyo=${NAVIDAD_YEAR}&sorteo=NAVIDAD`
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error('Error en la respuesta de la API')
    }

    const data: LotteryApiResponse = await response.json()

    // Verificar si hay error en la respuesta
    if (data.error) {
      return {
        number,
        amountBet,
        hasPrize: false,
        prizeAmount: 0,
        prizeDescription: 'No premiado',
        netProfit: -amountBet
      }
    }

    // Procesar premios si existen
    if (data.premios && data.premios.length > 0) {
      const mainPrize = data.premios[0]
      if (mainPrize) {
        const prizeAmount = mainPrize.euros || 0
        return {
          number,
          amountBet,
          hasPrize: true,
          prizeAmount,
          prizeDescription: mainPrize.premio || 'Premio',
          netProfit: prizeAmount - amountBet
        }
      }
    }

    // Si hay premio directo
    if (data.premio && data.premio > 0) {
      return {
        number,
        amountBet,
        hasPrize: true,
        prizeAmount: data.premio,
        prizeDescription: 'Premio',
        netProfit: data.premio - amountBet
      }
    }

    // Sin premio
    return {
      number,
      amountBet,
      hasPrize: false,
      prizeAmount: 0,
      prizeDescription: 'No premiado',
      netProfit: -amountBet
    }

  } catch (error) {
    console.error(`Error checking number ${number}:`, error)
    throw error
  }
}

/**
 * Obtiene la fecha del sorteo de Navidad
 */
export function getDrawDate(): Date {
  // El sorteo de Navidad siempre es el 22 de diciembre
  return new Date(NAVIDAD_YEAR, 11, 22, 9, 0, 0) // 22 diciembre a las 9:00
}

/**
 * Verifica si el sorteo ya se ha celebrado
 */
export function isDrawCompleted(): boolean {
  const now = new Date()
  const drawDate = getDrawDate()
  return now >= drawDate
}

/**
 * Obtiene el tiempo restante hasta el sorteo
 */
export function getTimeUntilDraw(): {
  days: number
  hours: number
  minutes: number
  seconds: number
} {
  const now = new Date()
  const drawDate = getDrawDate()
  const diff = drawDate.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000)
  }
}
