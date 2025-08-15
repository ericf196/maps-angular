export enum Icon {
  RED = 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
  BLUE = 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
  GREEN = 'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
  YELLOW = 'https://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
  ORANGE = 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png',
  PURPLE = 'https://maps.google.com/mapfiles/ms/icons/purple-dot.png',
  PINK = 'https://maps.google.com/mapfiles/ms/icons/pink-dot.png',
  LIGHT_BLUE = 'https://maps.google.com/mapfiles/ms/icons/ltblue-dot.png'
}

export enum IconColor {
  RED = 'red',
  BLUE = 'blue',
  GREEN = 'green',
  YELLOW = 'yellow',
  ORANGE = 'orange',
  PURPLE = 'purple',
  PINK = 'pink',
  LIGHT_BLUE = 'light-blue'
}

export interface SimpleMarker {
  id: string;
  position: google.maps.LatLngLiteral;
  title: string;
  info?: string;
  icon: Icon;
  iconColor: IconColor;
}

export interface HouseProperty {
  id: string;
  name: string;
  description: string;
  price: number;
  lngLat: { lng: number; lat: number };
  tags: string[];
}
