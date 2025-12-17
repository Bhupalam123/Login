import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  //constructor() { }

  private apiUrl = 'http://localhost:8082/auth/login';

  constructor(private http: HttpClient) {}

  login(data: any) {
    console.log("data",data);
    return this.http.post(this.apiUrl, data, { responseType: 'text' });
  }
}
