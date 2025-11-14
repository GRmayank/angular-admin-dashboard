import { Injectable } from '@angular/core';

const KEY = 'admindash_settings_v1';
@Injectable({ providedIn: 'root'})
export class SettingsService {
  defaultSettings = { darkMode:false, defaultChart: 'line', realtime: false };
  get(){ try{ return JSON.parse(localStorage.getItem(KEY)) || this.defaultSettings; }catch(e){ return this.defaultSettings; } }
  save(s:any){ localStorage.setItem(KEY, JSON.stringify(s)); }
}
