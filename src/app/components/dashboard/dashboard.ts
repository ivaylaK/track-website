import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {DomSanitizer} from '@angular/platform-browser';
import {activities} from '../../activities';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  activities = activities;

  constructor(private sanitizer: DomSanitizer) {
    this.activities.forEach(activity => {
      activity.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(activity.mapUrl)
    });
  }

  shoes = [
    'Adidas Adizero Evo SL',
    'Asics Novablast 3',
    'Asics Superblast 2',
    'Salomon Aero Glide'
  ];

  bikes = [
    'Van Rysel Rennrad EDR AF Shimano Tiagra',
    'Van Rysel Triathlonrad Shimano Ultegra Di2'
  ];
}
