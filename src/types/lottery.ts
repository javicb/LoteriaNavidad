export interface LotteryNumber {
  number: string
  serie: number | null
}

export interface PrizeResult {
  number: string
  hasPrize: boolean
  prizeAmount: number
  prizeDescription: string
}

export interface LotteryApiResponse {
  error?: string
  numero?: string
  premio?: number
  premios?: Array<{
    premio: string
    euros: number
  }>
}
