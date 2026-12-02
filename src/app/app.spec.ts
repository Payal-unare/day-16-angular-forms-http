import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';

describe('Task Submission Form', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient()]
    }).compileComponents();
  });

  it('should create the form component', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should reject an empty form', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    expect(component.taskForm.invalid).toBe(true);
  });

  it('should reject an invalid email', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    component.taskForm.controls.email.setValue('not-an-email');

    expect(component.email.invalid).toBe(true);
  });

  it('should reject a title shorter than 3 characters', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    component.title.setValue('Hi');

    expect(component.title.hasError('minlength')).toBe(true);
  });

  it('should accept valid form values', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    component.taskForm.setValue({
      title: 'Create dashboard',
      email: 'student@example.com',
      description: 'Build and test the dashboard form'
    });

    expect(component.taskForm.valid).toBe(true);
  });
});