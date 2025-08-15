import { AfterViewInit, Component, inject, signal, ViewChild } from '@angular/core';
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';
import { environment } from '../../../../environments/environment';
import { GoogleMapsConfigServiceService } from '../../../services/google-maps-config-service/google-maps-config-service.service';
import { Subject, takeUntil } from 'rxjs';
import { IconColor, Icon, SimpleMarker } from '../../../interfaces/map-marker.interface';

@Component({
  selector: 'app-markers-page',
  imports: [GoogleMapsModule],
  templateUrl: './markers-page.component.html',
  styleUrl: './markers-page.component.css',
})
export class MarkersPageComponent implements AfterViewInit {
  /*iconColors: string [] = [
    'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/orange-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/purple-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/pink-dot.png',
    'https://maps.google.com/mapfiles/ms/icons/ltblue-dot.png'
  ];*/

  //private destroy$ = new Subject<void>();

  googleMapsConfigService = inject(GoogleMapsConfigServiceService);

  @ViewChild(GoogleMap) map!: GoogleMap;
  isGoogleMapsLoaded = false;
  zoom = signal(14);

  coordinates = signal({
    lng: -69.367300,
    lat: 10.067114
  });

  markers = signal<SimpleMarker[]>([]);
  selectedMarker: SimpleMarker | null = null;

  newMarkerTitle = '';
  newMarkerLat: number | null = null;
  newMarkerLng: number | null = null;
  searchAddress = '';
  currentCenter: google.maps.LatLngLiteral = { lat: 19.4326, lng: -99.1332 };

  ngAfterViewInit() {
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

  selectMarker(marker: SimpleMarker, index: number) {
    this.selectedMarker = marker;
    console.log('Marcador seleccionado:', marker);
  }

  addMarkerOnClick(event: google.maps.MapMouseEvent) {
    if (event.latLng) {
      const position = event.latLng.toJSON();
      console.log('Posición del nuevo marcador:', position);
      const number = Math.floor(Math.random() * Object.values(Icon).length);
      const randomIcon = Object.values(Icon)[number];
      const randomIconColor = Object.values(IconColor)[number];
      const newMarker: SimpleMarker = {
        id: (this.markers().length + 1).toString(),
        position: position,
        title: `Marcador ${this.markers().length + 1}`,
        info: `Creado el ${new Date().toLocaleString()}`,
        icon: randomIcon,
        iconColor: randomIconColor
      };
      console.log('Nuevo marcador:', newMarker);
      console.log('Total de marcadores:', this.markers().length);

      this.markers.set([...this.markers(), newMarker]);
    }
  }

  centerOnMarker(marker: SimpleMarker): void {
    console.log('Centrando en marcador:', marker);
    this.currentCenter = marker.position;
  }

  deleteMarker(marker: SimpleMarker): void {
    console.log('Eliminando marcador:', marker);
    console.log('Marcadores antes de eliminar:', this.markers());
    this.markers.set(this.markers().filter(m => m.id !== marker.id));
  }

}
