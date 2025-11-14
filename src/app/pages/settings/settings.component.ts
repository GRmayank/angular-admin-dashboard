import { Component } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({ 
  selector:'app-settings', 
  templateUrl:'./settings.component.html' 
})
export class SettingsComponent{
  settings:any;
  constructor(private settingsSvc: SettingsService){ this.settings = {...this.settingsSvc.get()}; }
  save(){ this.settingsSvc.save(this.settings); alert('Settings saved'); }
}
