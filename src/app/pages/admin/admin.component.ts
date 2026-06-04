import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { UserService, User } from '../../services/user.service';
import { ProjectService, Project } from '../../services/project.service';
import { BlogService, BlogPost } from '../../services/blog.service';
import { ToastService } from '../../shared/toast/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  role: string | null = null;
  currentUser: any = null;
  activeTab: string = 'dashboard';

  // Data arrays
  users: User[] = [];
  projects: Project[] = [];
  blogs: BlogPost[] = [];

  constructor(
    private auth: AuthService,
    private userService: UserService,
    private projectService: ProjectService,
    private blogService: BlogService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    this.role = this.auth.getUserRole();
    
    if (!this.role) {
      this.logout();
      return;
    }
    
    this.loadData();
  }

  loadData(): void {
    if (this.role === 'SUPER_ADMIN' || this.role === 'ADMIN') {
      this.userService.getAllUsers().subscribe(users => this.users = users);
      this.projectService.getAllProjects().subscribe(projects => this.projects = projects);
      this.blogService.getAllBlogs().subscribe({
        next: (blogs) => {
          this.blogs = blogs;
          // Inject dummy hardcoded blogs for testing if the list is empty
          if (this.blogs.length === 0) {
            this.blogs = [
              { id: 101, title: 'Why Microservices Are the Future', content: '...', status: 'PENDING', authorId: 1, author: { name: 'Dummy Employee 1', email: 'e1@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
              { id: 102, title: 'Top 10 Web Design Trends in 2026', content: '...', status: 'PENDING', authorId: 2, author: { name: 'Dummy Employee 2', email: 'e2@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
            ];
          }
        },
        error: () => {
          // Fallback dummy data if backend connection fails
          this.blogs = [
            { id: 101, title: 'Why Microservices Are the Future', content: '...', status: 'PENDING', authorId: 1, author: { name: 'Dummy Employee 1', email: 'e1@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: 102, title: 'Top 10 Web Design Trends in 2026', content: '...', status: 'PENDING', authorId: 2, author: { name: 'Dummy Employee 2', email: 'e2@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
          ];
        }
      });
    } else if (this.role === 'EMPLOYEE') {
      this.blogService.getMyBlogs().subscribe({
        next: (blogs) => {
          this.blogs = blogs;
          if (this.blogs.length === 0) {
            this.blogs = [
              { id: 101, title: 'My First Blog Post', content: '...', status: 'PENDING', authorId: 3, author: { name: 'Dummy Employee', email: 'employee@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
            ];
          }
        },
        error: () => {
          this.blogs = [
            { id: 101, title: 'My First Blog Post', content: '...', status: 'PENDING', authorId: 3, author: { name: 'Dummy Employee', email: 'employee@dummy.com' }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
          ];
        }
      });
    }
  }

  switchTab(tab: string): void {
    this.activeTab = tab;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  // --- Actions ---
  approveBlog(id: number | undefined): void {
    if (id) {
      if (id === 101 || id === 102) {
        const blog = this.blogs.find(b => b.id === id);
        if (blog) blog.status = 'APPROVED';
        this.toast.success('Dummy Blog approved!');
        return;
      }
      this.blogService.reviewBlog(id, 'APPROVED').subscribe(() => {
        this.toast.success('Blog approved!');
        this.loadData();
      });
    }
  }

  rejectBlog(id: number | undefined): void {
    if (id) {
      if (id === 101 || id === 102) {
        const blog = this.blogs.find(b => b.id === id);
        if (blog) blog.status = 'REJECTED';
        this.toast.success('Dummy Blog rejected!');
        return;
      }
      this.blogService.reviewBlog(id, 'REJECTED').subscribe(() => {
        this.toast.success('Blog rejected!');
        this.loadData();
      });
    }
  }

  // --- Rich Text Editor Actions ---
  formatText(command: string, value: string = ''): void {
    if (command === 'createLink') {
      const url = prompt('Enter link URL:', 'https://');
      if (!url) return;
      value = url;
    } else if (command === 'insertImage') {
      const url = prompt('Enter image URL:', 'https://');
      if (!url) return;
      value = url;
    }
    document.execCommand(command, false, value);
  }

  createDummyProject(): void {
    this.switchTab('create_project');
  }

  createDummyBlog(): void {
    this.switchTab('create_blog');
  }

  editDummyBlog(): void {
    this.switchTab('create_blog');
  }
}
