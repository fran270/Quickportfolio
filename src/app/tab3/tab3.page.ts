import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, IonCard, IonCardTitle, IonCardHeader, IonBadge, IonCardContent, IonFab} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { IonFabButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, 
    IonCard, ExploreContainerComponent, IonCardHeader, IonCardTitle, IonBadge, 
    IonCardContent, IonFab, IonFabButton],
})
export class Tab3Page {
  constructor() {}
}
