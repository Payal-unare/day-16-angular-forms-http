import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskApiService } from './task-api.service';
import { TaskApiResponse, TaskSubmission } from './task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly formBuilder = inject(FormBuilder);
  private readonly taskApi = inject(TaskApiService);

  loading = false;
  successMessage = '';
  errorMessage = '';
  submittedTask: TaskApiResponse | null = null;

  taskForm = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
  });

  get title() {
    return this.taskForm.controls.title;
  }

  get email() {
    return this.taskForm.controls.email;
  }

  get description() {
    return this.taskForm.controls.description;
  }

  submitForm(): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.submittedTask = null;

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const payload: TaskSubmission = this.taskForm.getRawValue();

    this.taskApi.submitTask(payload).subscribe({
      next: (response) => {
        this.submittedTask = response;
        this.successMessage = `Task submitted successfully. API response ID: ${response.id}`;
        this.taskForm.reset();
      },
     error: () => {
  this.errorMessage = 'Submission failed. Please check your connection and try again.';
  this.loading = false;
},
      complete: () => {
        this.loading = false;
      }
    });
  }
}