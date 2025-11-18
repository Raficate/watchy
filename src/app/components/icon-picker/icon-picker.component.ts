import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-icon-picker',
  standalone: true,
  imports: [CommonModule, IonicModule, HttpClientModule],
  template: `
    <button class="square-btn" (click)="open = true" aria-label="Seleccionar icono">
      <img [src]="selectedIconUrl" alt="icon" class="btn-icon" />
    </button>

    <div class="overlay" *ngIf="open" (click)="closeOnBackdrop($event)">
      <div class="picker" (click)="$event.stopPropagation()">
        <div class="picker-header">
          <h3>Selecciona un icono</h3>
          <button class="close-btn" (click)="open = false">Cerrar</button>
        </div>

        <div class="icons-grid">
          <div class="icon-cell" *ngFor="let f of icons">
            <img
              [src]="'assets/icons/' + f"
              [alt]="f"
              (click)="select(f)"
              [class.picked]="f === selected"
            />
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
    .square-btn{
      width:64px;height:64px;border-radius:8px;border:1px solid var(--ion-color-step-50);display:flex;align-items:center;justify-content:center;background:var(--ion-background-color);
    }
    .btn-icon{width:48px;height:48px;object-fit:contain}

    .overlay{position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:9999}
    .picker{width:min(720px,95%);max-height:80vh;background:var(--ion-background-color);border-radius:12px;padding:16px;overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,0.3)}
    .picker-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
    .close-btn{background:transparent;border:0;color:var(--ion-color-primary);font-weight:600}

    .icons-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:10px}
    .icon-cell{padding:6px;border-radius:8px;display:flex;align-items:center;justify-content:center}
    .icon-cell img{width:56px;height:56px;object-fit:contain;cursor:pointer;border-radius:8px;padding:4px}
    .icon-cell img.picked{outline:3px solid var(--ion-color-primary);}
  `,
  ],
})
export class IconPickerComponent implements OnInit {
  @Input() selected?: string;
  @Output() selectedChange = new EventEmitter<string>();

  open = false;
  icons: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Cargar manifest con la lista de iconos
    this.http.get<string[]>('assets/icons/icons.json').subscribe({
      next: (list) => (this.icons = list),
      error: () => {
        // Si no existe icons.json, dejamos vacío y mostramos instrucción
        this.icons = [];
        console.warn('No se pudo cargar assets/icons/icons.json. Asegúrate de crearlo con la lista de SVG.');
      },
    });
  }

  get selectedIconUrl(): string {
    if (this.selected) return `assets/icons/${this.selected}`;
    if (this.icons && this.icons.length > 0) return `assets/icons/${this.icons[0]}`;
    // placeholder transparent svg to avoid broken image icon
    return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'></svg>`;
  }

  select(filename: string) {
    this.selected = filename;
    this.selectedChange.emit(filename);
    this.open = false;
  }

  closeOnBackdrop(e: MouseEvent) {
    // cerrar al pulsar fuera
    this.open = false;
  }
}
