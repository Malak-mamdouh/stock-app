import { Injectable, signal } from '@angular/core';
import { Stock } from '../models/stock.model';
import { HttpClient } from '@angular/common/http';
import { map, retry, switchMap, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  API_URL = 'http://localhost:3000/api/stocks';
  stocks = signal<Stock[]>([]);
  loading = signal(true);
  error = signal<any>(null);
  constructor(private http: HttpClient) {
    
  }

  toggle(symbol: string) {
    this.stocks.update(list =>
      list.map(s => s.symbol === symbol ? { ...s, enabled: !s.enabled } : s)
    );
  }

  getStock() {
    timer(0,60000).pipe(
      switchMap(() => this.http.get<any[]>(this.API_URL).pipe(retry(3))),
      map(stocks =>
          stocks.map(s => ({
            ...s,
            symbol: s.name,
            price: s.price,
            dayLow: s.dayRange.slice(0, s.dayRange.indexOf('-')).trim(),
            dayHigh: s.dayRange.slice(s.dayRange.indexOf('-') + 1).trim(),
            week52Low: s.week52Range.slice(0, s.week52Range.indexOf('-')).trim(),
            week52High: s.week52Range.slice(s.week52Range.indexOf('-') + 1).trim(),
            enabled: true
          }))
      )
    ).subscribe(data => {this.stocks.set(data) 
      this.loading.set(false);
      this.error.set(null);
    } , err => {
          console.log(err) ;
          if(this.stocks().length === 0){
            this.error.set('Faild to load Stocks')
          } 
      }
    );  
  }

}
