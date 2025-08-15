import { TestBed } from '@angular/core/testing';

import { GoogleMapsConfigServiceService } from './google-maps-config-service.service';

describe('GoogleMapsConfigServiceService', () => {
  let service: GoogleMapsConfigServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoogleMapsConfigServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
