import { Component, OnInit } from '@angular/core';
import { Patient } from '../../../../core/models/patient.model';
import { PatientService } from '../../../../core/services/patient.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { LazyLoadEvent } from 'primeng/api';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patients-list',
  templateUrl: './patients-list.component.html'
})
export class PatientsListComponent implements OnInit {
  patients: Patient[] = [];
  totalRecords = 0;
  pageSize = 10;
  page = 1;
  loading = false;

  // filtros
  nameFilter = '';
  documentFilter = '';

  private filterSubject = new Subject<void>();

  constructor(
    private patientService: PatientService,
    private messageService: MessageService,
    private confirmation: ConfirmationService,
    private router: Router
  ) {
    this.filterSubject.pipe(debounceTime(400)).subscribe(() => this.loadPatients({ first: 0, rows: this.pageSize }));
  }

  ngOnInit() {}

  loadPatients(event: LazyLoadEvent) {
    this.loading = true;
    const rows = event.rows ?? this.pageSize;
    const first = event.first ?? 0;
    const page = Math.floor(first / rows) + 1;

    this.patientService.getPatients(page, rows, this.nameFilter, this.documentFilter)
      .subscribe({
        next: res => {
          this.patients = res.items;
          this.totalRecords = res.total;
          this.pageSize = res.pageSize ?? rows;
          this.loading = false;
        },
        error: () => this.loading = false
      });
  }

  onFilterChange() {
    this.filterSubject.next();
  }

  view(patient: Patient) {
    this.router.navigate(['/patients/view', patient.patientId]);
  }

  edit(patient: Patient) {
    this.router.navigate(['/patients/edit', patient.patientId]);
  }

  confirmDelete(patient: Patient) {
    this.confirmation.confirm({
      message: `¿Eliminar paciente ${patient.firstName} ${patient.lastName}?`,
      accept: () => {
        this.patientService.deletePatient(patient.patientId).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Eliminado', detail: 'Paciente eliminado' });
            // recargar
            this.loadPatients({ first: 0, rows: this.pageSize });
          }
        });
      }
    });
  }

  exportCsv() {
    // simple CSV export client-side
    const headers = ['Documento', 'Nombre', 'Apellidos', 'Email', 'Teléfono', 'Fecha creación'];
    const rows = this.patients.map(p => [
      `${p.documentType} ${p.documentNumber}`,
      p.firstName,
      p.lastName,
      p.email ?? '',
      p.phoneNumber ?? '',
      p.createdAt ?? ''
    ]);
    const csv = [headers, ...rows].map(r => r.map(cell => `"${(cell ?? '').toString().replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `patients_${new Date().toISOString()}.csv`; a.click(); URL.revokeObjectURL(url);
  }
}
