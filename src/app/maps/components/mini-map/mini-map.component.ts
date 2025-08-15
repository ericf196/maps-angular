import { AfterViewInit, Component, input } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { GoogleMapsModule } from '@angular/google-maps';

@Component({
  selector: 'app-mini-map',
  imports: [GoogleMapsModule],
  templateUrl: './mini-map.component.html',
  styleUrl: './mini-map.component.css'
})
export class MiniMapComponent implements AfterViewInit {

  isGoogleMapsLoaded = false;
  position = input.required<google.maps.LatLngLiteral | google.maps.LatLng>();
  simpleFixed: google.maps.MapOptions = {
    draggable: false,              // ❌ No arrastrar
    zoomControl: false,            // ❌ Sin botones zoom
    scrollwheel: false,            // ❌ Sin scroll
    disableDoubleClickZoom: true,  // ❌ Sin doble click
    gestureHandling: 'none',       // ❌ Sin gestos táctiles
    mapTypeControl: false,         // ❌ Sin cambio vista
    streetViewControl: false,      // ❌ Sin Street View
    fullscreenControl: false,       // ❌ Sin pantalla completa
  };

  ngAfterViewInit() {
    console.log('position', this.position());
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

}
