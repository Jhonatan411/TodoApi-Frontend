import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientService } from '../../../../core/services/patient.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-patients-form',
  templateUrl: './patients-form.component.html'
})
export class PatientsFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  idToEdit?: number;
  loading = false;

  documentTypes = ['CC','TI','PAS'];

  constructor(
    private fb: FormBuilder,
    private svc: PatientService,
    private route: ActivatedRoute,
    private router: Router,
    private message: MessageService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      documentType: ['', Validators.required],
      documentNumber: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      birthDate: [null, Validators.required],
      phoneNumber: [''],
      email: ['', Validators.email]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.idToEdit = +id;
      this.loadPatient(this.idToEdit);
    }
  }

  loadPatient(id: number) {
    this.svc.getPatient(id).subscribe(p => {
      this.form.patchValue({
        documentType: p.documentType,
        documentNumber: p.documentNumber,
        firstName: p.firstName,
        lastName: p.lastName,
        birthDate: new Date(p.birthDate),
        phoneNumber: p.phoneNumber,
        email: p.email
      });
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const payload = {
      documentType: this.form.value.documentType,
      documentNumber: this.form.value.documentNumber,
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      birthDate: this.form.value.birthDate.toISOString().split('T')[0],
      phoneNumber: this.form.value.phoneNumber,
      email: this.form.value.email
    };

    if (this.isEdit && this.idToEdit) {
      this.svc.updatePatient(this.idToEdit, payload).subscribe({
        next: () => {
          this.message.add({ severity: 'success', summary: 'Actualizado', detail: 'Paciente actualizado' });
          this.router.navigate(['/patients']);
        },
        error: () => this.loading = false,
        complete: () => this.loading = false
      });
    } else {
      this.svc.createPatient(payload).subscribe({
        next: () => {
          this.message.add({ severity: 'success', summary: 'Creado', detail: 'Paciente creado' });
          this.router.navigate(['/patients']);
        },
        error: () => this.loading = false,
        complete: () => this.loading = false
      });
    }
  }
}
