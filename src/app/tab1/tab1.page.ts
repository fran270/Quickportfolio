import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonIcon, IonCardContent, IonContent, IonCard, IonButton } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { IonicSlides } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonIcon, IonTitle, IonContent, IonCardContent, ExploreContainerComponent, IonCard, IonButton],
})
export class Tab1Page {
  constructor() {
    addIcons({ add});
  }
}
