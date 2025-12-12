import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_KEY, SUPABASE_URL } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient | undefined;

  constructor() {
    this.supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
  }

  // 1. Получить последний AI-отчет
  async getLatestReport() {
    const { data, error } = await this.supabase!
      .from('ai_reports') // Use non-null assertion as supabase is initialized in constructor
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) throw error;
    return data;
  }

  // 2. Получить график цен (последние 24 точки)
  async getPriceHistory() {
    const { data, error } = await this.supabase!
      .from('market_snapshots')
      .select('price_usd, recorded_at')
      .order('recorded_at', { ascending: false }) // Сначала свежие
      .limit(24); // За последние ~сутки (если пишем раз в час)

    if (error) throw error;
    // Разворачиваем массив, чтобы график шел слева направо (от старых к новым)
    return data ? data.reverse() : [];
  }
}