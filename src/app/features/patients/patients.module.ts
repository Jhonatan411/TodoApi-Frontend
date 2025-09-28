import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientsListComponent } from './list/patients-list/patients-list.component';
import { PatientsFormComponent } from './form/patients-form/patients-form.component';
import { PatientsDetailComponent } from './detail/patients-detail/patients-detail.component';
import { PatientsRoutingModule } from './patients-routing.module';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';

@NgModule({
  declarations: [
    PatientsListComponent,
    PatientsFormComponent,
    PatientsDetailComponent
  ],
  imports: [
    CommonModule,
    PatientsRoutingModule,
    TableModule,
    PaginatorModule,
    ButtonModule,
    ToastModule,
    ConfirmDialogModule,
    InputTextModule,
    ReactiveFormsModule,
    CalendarModule,
    DialogModule
  ],
  providers: []
})
export class PatientsModule {}
