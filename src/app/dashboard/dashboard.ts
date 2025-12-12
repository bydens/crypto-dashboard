import { Component, OnInit } from '@angular/core';
import { SupabaseService } from '../supabase';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  latestReport: any;
  currentPrice: any;
  loading = true;

  // Внедряем наш сервис
  constructor(private supabase: SupabaseService) { }

  async ngOnInit() {
    try {
      // 1. Загружаем отчет ИИ
      this.latestReport = await this.supabase.getLatestReport();

      // 2. Загружаем цены (берем последнюю из массива истории)
      const history = await this.supabase.getPriceHistory();
      if (history && history.length > 0) {
        // Так как мы делали reverse() в сервисе, самая свежая цена — последняя
        this.currentPrice = history[history.length - 1];
      }

    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      this.loading = false;
    }
  }

  // Функция для цвета настроения (Зеленый/Красный)
  getSentimentColor(score: number): string {
    if (score >= 70) return 'green';
    if (score <= 40) return 'red';
    return 'orange';
  }
}