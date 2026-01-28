export interface Stock {
  symbol:string;
  name: string;
  price: number;
  dayHigh: number;
  dayLow: number;
  week52High: number;
  week52Low: number;
  enabled: boolean;
}
