import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonHeader, IonToolbar, IonTitle, IonButtons, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';
import { IonButton } from '@ionic/angular/standalone';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ThemeService, type ThemeMode } from '../services/theme.service';
import { addIcons } from 'ionicons';
import { filmOutline, tvOutline, cogOutline, contrastOutline, sunnyOutline, moonOutline, hardwareChipOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [
    CommonModule,
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    TranslateModule,
    RouterModule
  ],
})
export class TabsPage {
  currentTheme: ThemeMode = 'system';
  pageTitleKey = 'app.title';

  constructor(private themeService: ThemeService, private router: Router) {
    this.currentTheme = this.themeService.getTheme();

    // Registrar iconos usados por la app (asegura que <ion-icon name="..."> los muestre)
    addIcons({ filmOutline, tvOutline, cogOutline, contrastOutline, sunnyOutline, moonOutline, hardwareChipOutline });

    // Actualiza la clave de título cuando cambia la ruta
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      const url = this.router.url || '';
      if (url.startsWith('/tabs/movies-to-watch')) {
        this.pageTitleKey = 'pages.movies.title';
      } else if (url.startsWith('/tabs/series-to-watch')) {
        this.pageTitleKey = 'pages.series.title';
      } else if (url.startsWith('/tabs/config')) {
        this.pageTitleKey = 'pages.config.title';
      } else {
        this.pageTitleKey = 'app.title';
      }
    });
  }

  /**
   * Se ejecuta cuando el usuario cambia el tema desde el segment
   */
  async onThemeChange(event: any): Promise<void> {
    const newTheme = event.detail.value as ThemeMode;
    this.currentTheme = newTheme;
    await this.themeService.setTheme(newTheme, true);
  }

  /**
   * Retorna un label amigable para mostrar en el segment
   */
  getThemeLabel(theme: ThemeMode): string {
    return this.themeService.getThemeLabel(theme);
  }

  /**
   * Obtiene los temas disponibles
   */
  getAvailableThemes(): ThemeMode[] {
    return this.themeService.getAvailableThemes();
  }
}
