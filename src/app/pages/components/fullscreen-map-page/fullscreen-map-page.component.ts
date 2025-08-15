import { Component, computed, ElementRef, OnInit, signal, ViewChild, viewChild } from '@angular/core';
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';

import { environment } from '../../../../environments/environment';
import { CommonModule, DecimalPipe, JsonPipe } from '@angular/common';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-fullscreen-map-page',
  imports: [CommonModule, GoogleMapsModule, DecimalPipe, JsonPipe],
  templateUrl: './fullscreen-map-page.component.html',
  styleUrl: './fullscreen-map-page.component.css',
})
export class FullscreenMapPageComponent implements OnInit {

  zoom = signal(14);
  isGoogleMapsLoaded = false;
  //currentZoom = computed(() => this.zoom());

  coordinates = signal({
    lng: -74.5,
    lat: 40
  })

  //divElement = viewChild<ElementRef>('map');
  @ViewChild(GoogleMap) map!: GoogleMap;
  private zoomChange$ = new Subject<number>()

  ngOnInit() {
    console.log('Google Maps script loaded', environment.googleMapsApiKey);
    this.loadGoogleMapsScript().then(() => {
      this.isGoogleMapsLoaded = true;
      console.log('Google Maps cargado correctamente');
    }).catch(err => {
      console.error('Error cargando Google Maps:', err);
    });
  }

  loadGoogleMapsScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).google && (window as any).google.maps) {
        resolve();
        return;
      }

      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript) {
        existingScript.addEventListener('load', () => resolve());
        existingScript.addEventListener('error', reject);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.googleMapsApiKey}&v=weekly&loading=async`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = (err) => reject(err);
      document.head.appendChild(script);
    });
  }

  handleZoomChange(value: string) {
    this.zoom.set(Number(value));
  }

  onZoomChanged(): void {
    const currentZoom = this.map.getZoom() || this.zoom();
    this.zoomChange$.next(currentZoom);
    console.log('Zoom changed:', currentZoom);
    this.zoom.set(currentZoom);
  }

  onDragEnd(): void {
    const newCenter = this.map.getCenter();

    this.coordinates.set({
      lng: newCenter?.lng() || this.coordinates().lng,
      lat: newCenter?.lat() || this.coordinates().lat
    });
  }

}
