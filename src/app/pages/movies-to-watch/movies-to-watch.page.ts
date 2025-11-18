import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-movies-to-watch',
  templateUrl: './movies-to-watch.page.html',
  styleUrls: ['./movies-to-watch.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class MoviesToWatchPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
