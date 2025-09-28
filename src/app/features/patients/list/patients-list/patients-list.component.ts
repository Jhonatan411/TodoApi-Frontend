import { Component, OnInit } from '@angular/core';
import { Patient } from '../../../../core/models/patient.model';
import { PatientService } from '../../../../core/services/patient.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';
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
  loading = false;

  // filtros
  nameFilter = '';
  documentFilter = '';
  createdAfter?: Date;

  private filterSubject = new Subject<void>();

  constructor(
    private patientService: PatientService,
    private messageService: MessageService,
    private confirmation: ConfirmationService,
    private router: Router
  ) {
    this.filterSubject.pipe(debounceTime(400)).subscribe(() => {
      this.loadPatients({ first: 0, rows: this.pageSize });
    });
  }

  ngOnInit() {}

  loadPatients(event: TableLazyLoadEvent) {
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

  filterByDate() {
    if (!this.createdAfter) return;

    const isoDate = this.createdAfter.toISOString().split('T')[0]; // YYYY-MM-DD
    this.loading = true;

    this.patientService.getPatientsCreatedAfter(isoDate).subscribe({
      next: (res) => {
        this.patients = res;
        this.totalRecords = res.length;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  create() {
    this.router.navigate(['/patients/create']);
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
            this.loadPatients({ first: 0, rows: this.pageSize });
          }
        });
      }
    });
  }

  exportCsv() {
    const headers = ['Documento', 'Nombre', 'Apellidos', 'Email', 'Teléfono', 'Fecha creación'];
    const rows = this.patients.map(p => [
      `${p.documentType} ${p.documentNumber}`,
      p.firstName,
      p.lastName,
      p.email ?? '',
      p.phoneNumber ?? '',
      p.createdAt ?? ''
    ]);
    const csv = [headers, ...rows]
      .map(r => r.map(cell => `"${(cell ?? '').toString().replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patients_${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
