export interface LotteryNumber {
  number: string
  serie: number | null
  amountBet: number
}

export interface PrizeResult {
  number: string
  amountBet: number
  hasPrize: boolean
  prizeAmount: number
  prizeDescription: string
  netProfit: number
}

export interface LotteryApiResponse {
  hasPrize: boolean
  prizeAmount: number
  prizeDescription: string
}
