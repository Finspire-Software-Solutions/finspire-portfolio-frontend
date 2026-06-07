import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Project {
  id?: number;
  name: string;
  description?: string;
  status?: 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD';
  userId?: number | null;
  assignedTo?: { name: string; email: string };
  requirements?: string;
  attachment?: string;
  isPublished?: boolean;
  category?: string;
  client?: string;
  appUrl?: string;
  year?: string;
  duration?: string;
  teamSize?: string;
  services?: string;
  tags?: string;
  challenge?: string;
  solution?: string;
  results?: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private apiUrl = 'http://localhost:5000/api/projects'; 

  constructor(private http: HttpClient) {}

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }

  getPublishedProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/published`);
  }

  getMyProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/my-projects`);
  }

  createProject(project: Project): Observable<Project> {
    return this.http.post<Project>(this.apiUrl, project);
  }

  updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/${id}`, project);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
