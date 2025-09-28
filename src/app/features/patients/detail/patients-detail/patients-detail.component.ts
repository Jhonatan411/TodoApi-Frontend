import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../../../../core/services/patient.service';
import { Patient } from '../../../../core/models/patient.model';

@Component({
  selector: 'app-patients-detail',
  templateUrl: './patients-detail.component.html'
})
export class PatientsDetailComponent implements OnInit {
  patient?: Patient;

  constructor(private route: ActivatedRoute, private svc: PatientService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.svc.getPatient(id).subscribe(p => this.patient = p);
    }
  }
}
