import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SimpleMarker } from '../../interfaces/map-marker.interface';

@Injectable({
  providedIn: 'root'
})
export class GoogleMapsConfigServiceService {

  private markersSubject = new BehaviorSubject<SimpleMarker[]>([]);
  public markers$ = this.markersSubject.asObservable();

  constructor() { }

  addMarker(marker: SimpleMarker): void {
    const currentMarkers = this.markersSubject.value;
    this.markersSubject.next([...currentMarkers, marker]);
  }

  removeMarker(id: string): void {
    const currentMarkers = this.markersSubject.value;
    this.markersSubject.next(currentMarkers.filter(m => m.id !== id));
  }

  clearMarkers(): void {
    this.markersSubject.next([]);
  }
}
