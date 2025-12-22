import type { LotteryNumber, PrizeResult, LotteryApiResponse } from '../types/lottery'

const API_BASE_URL = 'https://elpais.com/loteria-de-navidad/numeros'
// Usar proxy CORS para evitar bloqueos
const CORS_PROXY = 'https://api.allorigins.win/raw?url='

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
    // Construir URL para la API de El País con proxy CORS
    const targetUrl = `${API_BASE_URL}/${number}/`
    const url = `${CORS_PROXY}${encodeURIComponent(targetUrl)}`
    
    const response = await fetch(url, {
      method: 'GET'
    })

    if (!response.ok) {
      throw new Error('Error en la respuesta de la API')
    }

    const html = await response.text()
    const data = parseElPaisResponse(html, number)

    // Procesar resultado
    if (data.hasPrize) {
      return {
        number,
        amountBet,
        hasPrize: true,
        prizeAmount: data.prizeAmount,
        prizeDescription: data.prizeDescription,
        netProfit: data.prizeAmount - amountBet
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
 * Parsea la respuesta HTML de El País
 */
function parseElPaisResponse(html: string, number: string): { hasPrize: boolean; prizeAmount: number; prizeDescription: string } {
  // Buscar si el número está premiado
  const noPremiadoMatch = html.match(/no ha sido premiado|sin premio/i)
  if (noPremiadoMatch) {
    return { hasPrize: false, prizeAmount: 0, prizeDescription: 'No premiado' }
  }

  // Buscar el premio
  const prizeMatch = html.match(/([\d.,]+)\s*€/)
  const descriptionMatch = html.match(/(Primer Premio|Segundo Premio|Tercer Premio|Cuarto Premio|Quinto Premio|Pedrea|Reintegro|Aproximación|Centena)/i)
  
  if (prizeMatch) {
    const prizeAmount = parseFloat(prizeMatch[1].replace(/\./g, '').replace(',', '.'))
    const description = descriptionMatch ? descriptionMatch[1] : 'Premiado'
    return { hasPrize: true, prizeAmount, prizeDescription: description }
  }

  return { hasPrize: false, prizeAmount: 0, prizeDescription: 'No premiado' }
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
