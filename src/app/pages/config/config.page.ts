import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonIcon, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService, type ThemeMode } from '../../services/theme.service';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonIcon, IonSelect, IonSelectOption, CommonModule, FormsModule, TranslateModule]
})
export class ConfigPage implements OnInit {
  currentTheme: ThemeMode = 'system';

  constructor(private themeService: ThemeService) { }

  async ngOnInit() {
    this.currentTheme = this.themeService.getTheme();
  }

  async onThemeChange(event: any): Promise<void> {
    const newTheme = event.detail ? event.detail.value : event;
    await this.themeService.setTheme(newTheme as ThemeMode, true);
    this.currentTheme = this.themeService.getTheme();
    // Si el usuario selecciona 'system' activamos el listener para cambios del SO
    if (newTheme === 'system') {
      this.themeService.bindSystemPreferenceChange();
    }
  }

  getThemeLabel(theme: ThemeMode): string {
    return this.themeService.getThemeLabel(theme);
  }
}
