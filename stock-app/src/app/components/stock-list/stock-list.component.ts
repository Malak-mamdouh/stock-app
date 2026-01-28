import { Component, computed, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss'],
  standalone: true,
  imports: [NgFor , CurrencyPipe , HttpClientModule , NgIf]
})
export class StockListComponent implements OnInit {

  stocks = this.stockService.stocks;
  loading = this.stockService.loading;
  error = this.stockService.error;
  constructor(private stockService: StockService) { }

  ngOnInit() {
    this.stockService.getStock();
  }


  toggleBtn(symbol: string) {
    this.stockService.toggle(symbol);
  }
}
