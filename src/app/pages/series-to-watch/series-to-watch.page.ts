import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-series-to-watch',
  templateUrl: './series-to-watch.page.html',
  styleUrls: ['./series-to-watch.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class SeriesToWatchPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
