import { Component } from '@angular/core';
import {bikes, shoes} from '../../gear';
import {activities} from '../../activities';

@Component({
  imports: [],
  selector: 'app-gear',
  styleUrl: './gear.scss',
  templateUrl: './gear.html',
})
export class Gear {

  activities = activities;

  shoes = shoes;
  bikes = bikes;

  gearUsage(name: string): number {
    return this.activities
      .filter(activity => activity.gear === name)
      .reduce((sum, activity) => sum + activity.distance, 0)
      ;
  }

  gearProgress(name: string, limit: number): number {
    return this.gearUsage(name) / limit * 100;
  }

  till(name: string, limit: number): string {
    return (limit - this.gearUsage(name)).toFixed();
  }
}
