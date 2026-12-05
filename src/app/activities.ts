import {SafeResourceUrl} from '@angular/platform-browser';

export interface Activity {
  name: string;
  type: 'run' | 'ride';
  distance: number;
  duration: number;
  gear: string;
  date: string;
  map: boolean;
  mapUrl: string;
  sanitizedUrl?: SafeResourceUrl;
}

export const activities: Activity[] = [
  {
    name: 'Vienna Night Run',
    type: 'run',
    distance: 5.02,
    duration: 1630,
    gear: 'Adidas Adizero Evo SL',
    date: '2026-09-17',
    map: false,
    mapUrl: "https://gpx.studio/embed?options=%7B%22files%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FivaylaK%2Ftrack-website%2Frefs%2Fheads%2Fmain%2Fpublic%2Factivities%2FVienna_Night_Run.gpx%22%5D%2C%22theme%22%3A%22dark%22%7D"
  },
  {
    name: 'Morning Ride',
    type: 'ride',
    distance: 75.10,
    duration: 12879,
    gear: 'Van Rysel Rennrad EDR AF Shimano Tiagra',
    date: '2026-07-12',
    map: false,
    mapUrl: "https://gpx.studio/embed?options=%7B%22files%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FivaylaK%2Ftrack-website%2Frefs%2Fheads%2Fmain%2Fpublic%2Factivities%2FMorning_Ride.gpx%22%5D%2C%22theme%22%3A%22dark%22%7D"
  },
  {
    name: 'München Marathon',
    type: 'run',
    distance: 42.75,
    duration: 16067,
    gear: 'Asics Superblast 2',
    date: '2026-10-11',
    map: false,
    mapUrl: "https://gpx.studio/embed?options=%7B%22files%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FivaylaK%2Ftrack-website%2Frefs%2Fheads%2Fmain%2Fpublic%2Factivities%2FMuenchen_Marathon.gpx%22%5D%2C%22theme%22%3A%22dark%22%7D"
  },
  {
    name: 'Evening Ride',
    type: 'ride',
    distance: 49.43,
    duration: 7906,
    gear: 'Van Rysel Triathlonrad Shimano Ultegra Di2',
    date: '2026-09-10',
    map: false,
    mapUrl: "https://gpx.studio/embed?options=%7B%22files%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FivaylaK%2Ftrack-website%2Frefs%2Fheads%2Fmain%2Fpublic%2Factivities%2FEvening_Ride.gpx%22%5D%2C%22theme%22%3A%22dark%22%7D"
  },
  {
    name: 'Morning Run',
    type: 'run',
    distance: 8.02,
    duration: 3397,
    gear: 'Asics Superblast 2',
    date: '2026-07-02',
    map: false,
    mapUrl: "https://gpx.studio/embed?options=%7B%22files%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2FivaylaK%2Ftrack-website%2Frefs%2Fheads%2Fmain%2Fpublic%2Factivities%2FMorning_Run.gpx%22%5D%2C%22theme%22%3A%22dark%22%7D"
  }
];

