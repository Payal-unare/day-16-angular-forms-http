export interface TaskSubmission {
  title: string;
  email: string;
  description: string;
}

export interface TaskApiResponse {
  id: number;
  title: string;
  email: string;
  description: string;
}