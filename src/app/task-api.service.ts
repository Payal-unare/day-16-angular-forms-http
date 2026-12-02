import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskApiResponse, TaskSubmission } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  submitTask(task: TaskSubmission): Observable<TaskApiResponse> {
    return this.http.post<TaskApiResponse>(this.apiUrl, task);
  }
}