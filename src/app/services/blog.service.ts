import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BlogPost {
  id?: number;
  title: string;
  slug?: string;
  description?: string;
  content: string;
  coverImage?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  category?: string;
  metaTitle?: string;
  metaDescription?: string;
  linkedinLink?: string;
  author?: { name: string; email?: string };
  authorId?: number;
  reviewedBy?: { name: string; email?: string };
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class BlogService {
  private apiUrl = 'http://localhost:5000/api/blogs';

  constructor(private http: HttpClient) { }

  getPublicBlogs(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(`${this.apiUrl}/public`, {
      headers: { 'X-Skip-Loader': 'true' }
    });
  }

  getAllBlogs(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(this.apiUrl);
  }

  getMyBlogs(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(`${this.apiUrl}/my-blogs`);
  }

  createBlog(blog: { title: string; content: string }): Observable<BlogPost> {
    return this.http.post<BlogPost>(this.apiUrl, blog);
  }

  updateBlog(id: number, blog: { title: string; content: string }): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.apiUrl}/${id}`, blog);
  }

  reviewBlog(id: number, status: 'APPROVED' | 'REJECTED'): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.apiUrl}/${id}/review`, { status });
  }

  deleteBlog(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
