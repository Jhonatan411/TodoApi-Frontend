import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientsListComponent } from './list/patients-list/patients-list.component';
import { PatientsFormComponent } from './form/patients-form/patients-form.component';
import { PatientsDetailComponent } from './detail/patients-detail/patients-detail.component';

const routes: Routes = [
  { path: '', component: PatientsListComponent },
  { path: 'create', component: PatientsFormComponent },
  { path: 'edit/:id', component: PatientsFormComponent },
  { path: 'view/:id', component: PatientsDetailComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PatientsRoutingModule {}
