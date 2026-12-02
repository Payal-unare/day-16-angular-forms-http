# Day 16 - Angular Forms and HTTP

## Project Overview

TaskFlow is an Angular task submission form demonstrating reactive forms, validation, typed HTTP requests, and RxJS Observable handling.

## Technologies

- Angular
- TypeScript
- Reactive Forms
- HttpClient
- RxJS
- Vitest

## Features

- Required-field, minimum-length, maximum-length, and email validation
- Typed API service using HttpClient
- Observable-based API submission
- Loading, success, and error feedback
- Displays the API response after submission
- Automated form validation tests

## Angular Concepts Demonstrated

- Reactive forms and FormBuilder
- Validators and form control states
- Typed HTTP request and response
- RxJS Observable subscription
- Handling success and error responses
- Unit testing form validation

## API

Demo endpoint: `https://jsonplaceholder.typicode.com/posts`

JSONPlaceholder is a testing API. It returns a simulated response and does not permanently store submitted data.

## Run Locally

```bash
npm install
ng serve
```

Open http://localhost:4200

## Run Tests

```bash
ng test --watch=false
```

## Production Build

```bash
ng build
```

## Assignment Details

- Day: 16
- Topic: Angular Forms and HTTP
- Submission: Validated form, API service, and validation tests

## Status

Completed - Day 16 Angular Forms and HTTP.
