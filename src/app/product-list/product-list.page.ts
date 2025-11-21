import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    CommonModule,
    FormsModule
  ]
})
export class ProductListPage implements OnInit {
  
  products = [
    {
      name: 'Wireless Headphones',
      price: 59.99,
      image: 'assets/image/beats_by_dr_dre_900_00183_01_studio_wireless_over_ear_headphone_1037578.jpg'
    },
    {
      name: 'Smart Watch',
      price: 89.99,
      image: 'https://ddfndelma2gpn.cloudfront.net/color/1591/oraimo_watch_5_black_1.webp'
    },
    {
      name: 'Bluetooth Speaker',
      price: 39.99,
      image: 'https://www.sencor.com/getmedia/6770caad-d0be-4d0d-b5f0-01bbc4c1c555/35059169.jpg.aspx?width=2100&height=2100&ext=.jpg'
    }
  ];

  constructor() {}

  ngOnInit() {}

  // 👉 Add this method
  viewDetails(product: any) {
    console.log('View Details clicked:', product);
  }
}
