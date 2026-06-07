import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { UserService, User } from '../../services/user.service';
import { ProjectService, Project } from '../../services/project.service';
import { BlogService, BlogPost } from '../../services/blog.service';
import { ReviewService, Review } from '../../services/review.service';
import { ToastService } from '../../shared/toast/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  @ViewChild('blogEditor', { static: false }) blogEditor!: ElementRef;
  @ViewChild('projectEditor', { static: false }) projectEditor!: ElementRef;

  role: string | null = null;
  currentUser: any = null;
  activeTab: string = 'dashboard';

  // Data arrays
  users: User[] = [];
  projects: Project[] = [];
  blogs: BlogPost[] = [];
  reviews: Review[] = [];

  // Form State
  newBlog: any = {
    title: '',
    slug: '',
    description: '',
    status: 'Draft',
    isPublished: false,
    showInFooter: false,
    category: '',
    metaTitle: '',
    metaDescription: '',
    coverImage: '',
    authorId: null,
    linkedinLink: ''
  };

  newProject: any = {
    name: '',
    description: '',
    status: 'IN_PROGRESS',
    userId: null,
    attachment: '',
    category: '',
    client: '',
    appUrl: '',
    year: '',
    duration: '',
    teamSize: '',
    services: '',
    tags: '',
    challenge: '',
    solution: '',
    results: ''
  };

  newReview: any = {
    author: '',
    role: '',
    logo: '',
    quote: ''
  };
  editingReviewIndex: number | null = null;

  availableCategories: string[] = ['Technology', 'Design', 'Business'];
  newCategoryName: string = '';

  constructor(
    private auth: AuthService,
    private userService: UserService,
    private projectService: ProjectService,
    private blogService: BlogService,
    private reviewService: ReviewService,
    private toast: ToastService,
    private router: Router
  ) { }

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
      this.userService.getAllUsers().subscribe({
        next: (users) => {
          this.users = users;
        },
        error: () => {
          this.users = [];
        }
      });

      this.projectService.getAllProjects().subscribe({
        next: (projects) => {
          this.projects = projects;
        },
        error: () => {
          this.projects = [];
        }
      });
      this.blogService.getAllBlogs().subscribe({
        next: (blogs) => {
          this.blogs = blogs;
          this.extractCategories();
        },
        error: () => {
          this.blogs = [];
        }
      });
    } else if (this.role === 'EMPLOYEE') {
      this.blogService.getMyBlogs().subscribe({
        next: (blogs) => {
          this.blogs = blogs;
          this.extractCategories();
        },
        error: () => {
          this.blogs = [];
        }
      });
    }

    // Load reviews for all roles
    this.reviews = this.reviewService.getReviews();
  }

  switchTab(tab: string): void {
    this.activeTab = tab;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  // --- Actions ---
  showEditUserModal = false;
  editingUser: User | null = null;
  selectedRoleForEdit: 'SUPER_ADMIN' | 'ADMIN' | 'EMPLOYEE' = 'EMPLOYEE';

  editUser(user: User): void {
    this.editingUser = { ...user };
    this.selectedRoleForEdit = user.role;
    this.showEditUserModal = true;
  }

  saveUserRole(): void {
    if (this.editingUser && this.editingUser.id !== undefined) {
      this.userService.updateUser(this.editingUser.id, { role: this.selectedRoleForEdit }).subscribe({
        next: () => {
          this.toast.success('User role updated!');
          this.loadData();
          this.showEditUserModal = false;
          this.editingUser = null;
        },
        error: (err) => {
          this.toast.error('Failed to update user');
          console.error(err);
        }
      });
    }
  }

  cancelEditUser(): void {
    this.showEditUserModal = false;
    this.editingUser = null;
  }

  showDeleteUserModal = false;
  deletingUserId: number | null = null;

  deleteUser(id: number | undefined): void {
    if (!id) return;
    this.deletingUserId = id;
    this.showDeleteUserModal = true;
  }

  confirmDeleteUser(): void {
    if (this.deletingUserId !== null) {
      this.userService.deleteUser(this.deletingUserId).subscribe({
        next: () => {
          this.toast.success('User deleted successfully!');
          this.loadData();
          this.showDeleteUserModal = false;
          this.deletingUserId = null;
        },
        error: (err) => {
          this.toast.error('Failed to delete user');
          console.error(err);
        }
      });
    }
  }

  cancelDeleteUser(): void {
    this.showDeleteUserModal = false;
    this.deletingUserId = null;
  }
  approveBlog(id: number | undefined): void {
    if (id) {
      this.blogService.reviewBlog(id, 'APPROVED').subscribe(() => {
        this.toast.success('Blog approved!');
        this.loadData();
      });
    }
  }

  rejectBlog(id: number | undefined): void {
    if (id) {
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
    this.newProject = {
      name: '',
      description: '',
      status: 'IN_PROGRESS',
      userId: null,
      attachment: '',
      category: '',
      client: '',
      appUrl: '',
      year: '',
      duration: '',
      teamSize: '',
      services: '',
      tags: '',
      challenge: '',
      solution: '',
      results: ''
    };
    if (this.projectEditor?.nativeElement) {
      this.projectEditor.nativeElement.innerHTML = 'Write the detailed project requirements...';
    }
    this.switchTab('create_project');
  }

  editProject(project: any): void {
    this.newProject = { ...project };
    this.switchTab('create_project');

    // We need to wait for the view to switch before we can access projectEditor
    setTimeout(() => {
      if (this.projectEditor?.nativeElement) {
        this.projectEditor.nativeElement.innerHTML = project.requirements || 'Write the detailed project requirements...';
      }
    }, 0);
  }

  showDeleteProjectModal = false;
  deletingProjectId: number | null = null;

  deleteProject(id: number): void {
    this.deletingProjectId = id;
    this.showDeleteProjectModal = true;
  }

  confirmDeleteProject(): void {
    if (this.deletingProjectId !== null) {
      this.projectService.deleteProject(this.deletingProjectId).subscribe({
        next: () => {
          this.toast.success('Project deleted successfully');
          this.loadData();
          this.showDeleteProjectModal = false;
          this.deletingProjectId = null;
        },
        error: (err) => {
          this.toast.error('Failed to delete project');
          console.error(err);
        }
      });
    }
  }

  cancelDeleteProject(): void {
    this.showDeleteProjectModal = false;
    this.deletingProjectId = null;
  }

  showPublishProjectModal = false;
  publishingProject: any = null;
  publishAction: string = '';

  togglePublishProject(project: any): void {
    this.publishingProject = project;
    this.publishAction = project.isPublished ? 'Unpublish' : 'Publish';
    this.showPublishProjectModal = true;
  }

  confirmPublishProject(): void {
    if (this.publishingProject) {
      this.projectService.updateProject(this.publishingProject.id, { isPublished: !this.publishingProject.isPublished } as any).subscribe({
        next: () => {
          this.toast.success(`Project ${this.publishAction}ed successfully`);
          this.loadData();
          this.showPublishProjectModal = false;
          this.publishingProject = null;
        },
        error: (err) => {
          this.toast.error(`Failed to ${this.publishAction} project`);
          console.error(err);
        }
      });
    }
  }

  cancelPublishProject(): void {
    this.showPublishProjectModal = false;
    this.publishingProject = null;
  }

  extractCategories(): void {
    const categories = new Set<string>(['Technology', 'Design', 'Business']); // Default categories
    this.blogs.forEach(blog => {
      if (blog.category) {
        categories.add(blog.category);
      }
    });
    this.availableCategories = Array.from(categories);
  }

  addCategory(): void {
    if (this.newCategoryName.trim()) {
      const cat = this.newCategoryName.trim();
      if (!this.availableCategories.includes(cat)) {
        this.availableCategories.push(cat);
      }
      this.newBlog.category = cat;
      this.newCategoryName = '';
      this.toast.success(`Category "${cat}" added and selected`);
    }
  }

  createDummyBlog(): void {
    // Reset form
    this.newBlog = {
      title: '', slug: '', description: '', status: 'Draft',
      isPublished: false, showInFooter: false, category: '',
      metaTitle: '', metaDescription: '', coverImage: '', authorId: null,
      linkedinLink: ''
    };
    if (this.blogEditor?.nativeElement) {
      this.blogEditor.nativeElement.innerHTML = 'Write your content...';
    }
    this.switchTab('create_blog');
  }

  editDummyBlog(blog: BlogPost): void {
    this.newBlog = { ...blog };
    // Also populate rich text editor
    setTimeout(() => {
      if (this.blogEditor?.nativeElement) {
        this.blogEditor.nativeElement.innerHTML = blog.content || 'Write your content...';
      }
    }, 0);
    this.switchTab('create_blog');
  }

  showDeleteBlogModal = false;
  deletingBlogId: number | null = null;

  deleteBlog(id: number | undefined): void {
    if (!id) return;
    this.deletingBlogId = id;
    this.showDeleteBlogModal = true;
  }

  confirmDeleteBlog(): void {
    if (this.deletingBlogId !== null) {
      this.blogService.deleteBlog(this.deletingBlogId).subscribe({
        next: () => {
          this.toast.success('Blog deleted successfully!');
          this.loadData();
          this.showDeleteBlogModal = false;
          this.deletingBlogId = null;
        },
        error: (err) => {
          this.toast.error('Failed to delete blog');
          console.error(err);
        }
      });
    }
  }

  cancelDeleteBlog(): void {
    this.showDeleteBlogModal = false;
    this.deletingBlogId = null;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.newBlog.coverImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  submitPost(): void {
    if (!this.newBlog.title) {
      this.toast.error('Title is required');
      return;
    }

    // Extract rich text content
    const htmlContent = this.blogEditor?.nativeElement?.innerHTML || '';

    // Map status
    const backendStatus = this.newBlog.status === 'Draft' ? 'PENDING' : 'PENDING'; // Can be mapped to APPROVED if needed

    const payload = {
      title: this.newBlog.title,
      slug: this.newBlog.slug || null,
      description: this.newBlog.description,
      content: htmlContent,
      coverImage: this.newBlog.coverImage,
      category: this.newBlog.category,
      metaTitle: this.newBlog.metaTitle,
      metaDescription: this.newBlog.metaDescription,
      linkedinLink: this.newBlog.linkedinLink,
      status: backendStatus,
      authorId: this.newBlog.authorId ? Number(this.newBlog.authorId) : undefined
    };

    if (this.newBlog.id) {
      this.blogService.updateBlog(this.newBlog.id, payload).subscribe({
        next: (res) => {
          this.toast.success('Blog updated successfully!');
          this.loadData();
          this.switchTab(this.role === 'SUPER_ADMIN' || this.role === 'ADMIN' ? 'blogs_review' : 'my_blogs');
        },
        error: (err) => {
          this.toast.error('Failed to update blog');
          console.error(err);
        }
      });
    } else {
      this.blogService.createBlog(payload).subscribe({
        next: (res) => {
          this.toast.success('Blog created successfully!');
          this.loadData();
          this.switchTab(this.role === 'SUPER_ADMIN' || this.role === 'ADMIN' ? 'blogs_review' : 'my_blogs');
        },
        error: (err) => {
          this.toast.error('Failed to create blog');
          console.error(err);
        }
      });
    }
  }

  onProjectFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Check file size (max 25MB)
      if (file.size > 25 * 1024 * 1024) {
        this.toast.error('File size exceeds 25MB limit');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.newProject.attachment = e.target.result;
        this.toast.success('File attached successfully');
      };
      reader.readAsDataURL(file);
    }
  }

  submitProject(): void {
    if (!this.newProject.name) {
      this.toast.error('Project Name is required');
      return;
    }

    // Extract rich text content
    const htmlContent = this.projectEditor?.nativeElement?.innerHTML || '';
    if (htmlContent === 'Write the detailed project requirements...') {
      this.newProject.requirements = '';
    } else {
      this.newProject.requirements = htmlContent;
    }

    const payload = {
      name: this.newProject.name,
      description: this.newProject.description,
      status: this.newProject.status,
      userId: this.newProject.userId ? Number(this.newProject.userId) : null,
      requirements: this.newProject.requirements,
      attachment: this.newProject.attachment,
      category: this.newProject.category,
      client: this.newProject.client,
      appUrl: this.newProject.appUrl,
      year: this.newProject.year,
      duration: this.newProject.duration,
      teamSize: this.newProject.teamSize,
      services: this.newProject.services,
      tags: this.newProject.tags,
      challenge: this.newProject.challenge,
      solution: this.newProject.solution,
      results: this.newProject.results
    };

    if (this.newProject.id) {
      this.projectService.updateProject(this.newProject.id, payload).subscribe({
        next: (res) => {
          this.toast.success('Project updated successfully!');
          this.loadData();
          this.switchTab('projects');
        },
        error: (err) => {
          this.toast.error('Failed to update project');
          console.error(err);
        }
      });
    } else {
      this.projectService.createProject(payload).subscribe({
        next: (res) => {
          this.toast.success('Project created successfully!');
          this.loadData();
          this.switchTab('projects');
        },
        error: (err) => {
          this.toast.error('Failed to create project');
          console.error(err);
        }
      });
    }
  }

  // --- Review Actions ---
  createDummyReview(): void {
    this.newReview = { author: '', role: '', logo: '', quote: '', isPublished: false };
    this.editingReviewIndex = null;
    this.switchTab('create_review');
  }

  editReview(review: any, index: number): void {
    this.newReview = { ...review };
    this.editingReviewIndex = index;
    this.switchTab('create_review');
  }

  togglePublishReview(index: number): void {
    this.reviews[index].isPublished = !this.reviews[index].isPublished;
    this.reviewService.saveReviews(this.reviews);
    this.toast.success(`Review ${this.reviews[index].isPublished ? 'published' : 'unpublished'} successfully!`);
  }

  showDeleteReviewModal = false;
  deletingReviewIndex: number | null = null;

  deleteReview(index: number): void {
    this.deletingReviewIndex = index;
    this.showDeleteReviewModal = true;
  }

  confirmDeleteReview(): void {
    if (this.deletingReviewIndex !== null) {
      this.reviews.splice(this.deletingReviewIndex, 1);
      this.reviewService.saveReviews(this.reviews);
      this.toast.success('Review deleted successfully!');
      this.showDeleteReviewModal = false;
      this.deletingReviewIndex = null;
    }
  }

  cancelDeleteReview(): void {
    this.showDeleteReviewModal = false;
    this.deletingReviewIndex = null;
  }

  submitReview(): void {
    if (!this.newReview.author || !this.newReview.quote) {
      this.toast.error('Author and Quote are required');
      return;
    }

    if (this.editingReviewIndex !== null) {
      this.reviews[this.editingReviewIndex] = { ...this.newReview };
      this.toast.success('Review updated successfully!');
    } else {
      this.newReview.id = Date.now().toString();
      this.reviews.push({ ...this.newReview });
      this.toast.success('Review created successfully!');
    }

    this.reviewService.saveReviews(this.reviews);
    this.switchTab('manage_reviews');
  }
}
