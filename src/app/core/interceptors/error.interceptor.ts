import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private messageService: MessageService) {}
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 0) {
          this.messageService.add({ severity: 'error', summary: 'Red', detail: 'No se puede conectar al servidor' });
        } else if (err.status === 409) {
          // Conflict - duplicado
          const detail = err.error?.message ?? 'Recurso duplicado';
          this.messageService.add({ severity: 'warn', summary: 'Duplicado', detail });
        } else if (err.status === 400) {
          const summary = err.error?.title ?? 'Error de validación';
          const details = err.error?.errors ? JSON.stringify(err.error.errors) : (err.error?.message ?? '');
          this.messageService.add({ severity: 'warn', summary, detail: details });
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.message || 'Error desconocido' });
        }
        return throwError(() => err);
      })
    );
  }
}
