import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private base = '/api/patients';

  constructor(private http: HttpClient) {}

  // Server-side pagination
  getPatients(page = 1, pageSize = 10, name?: string, documentNumber?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', String(page))
      .set('pageSize', String(pageSize));

    if (name) params = params.set('name', name);
    if (documentNumber) params = params.set('documentNumber', documentNumber);

    return this.http.get<any>(this.base, { params });
  }

  getPatient(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.base}/${id}`);
  }

  createPatient(payload: Partial<Patient>): Observable<Patient> {
    return this.http.post<Patient>(this.base, payload);
  }

  updatePatient(id: number, payload: Partial<Patient>) {
    return this.http.put(`${this.base}/${id}`, payload);
  }

  patchPatient(id: number, patch: any) {
    return this.http.patch(`${this.base}/${id}`, patch);
  }

  deletePatient(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  // Report endpoint (stored procedure)
  getPatientsCreatedAfter(after: string) {
    const params = new HttpParams().set('after', after);
    return this.http.get<Patient[]>(`${this.base}/filter/created-after`, { params });
  }

}
