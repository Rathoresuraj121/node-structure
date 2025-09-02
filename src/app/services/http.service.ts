import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  public readonly http = inject(HttpClient);

  get<T>(endpoint: string, baseUrl = ''): Observable<T> {
    baseUrl = baseUrl || environment.baseUrl;
    return this.http.get<T>(baseUrl + endpoint);
  }
}
