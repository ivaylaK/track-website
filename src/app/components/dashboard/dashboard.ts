import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {DomSanitizer} from '@angular/platform-browser';
import {activities} from '../../activities';
import {bikes, shoes} from '../../gear';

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
  shoes = shoes;
  bikes = bikes;

  constructor(private sanitizer: DomSanitizer) {
    this.activities.forEach(activity => {
      activity.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(activity.mapUrl)
    });
  }
}
