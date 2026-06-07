import { Injectable } from '@angular/core';

export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  logo: string;
  isPublished: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private readonly STORAGE_KEY = 'finspire_reviews';

  constructor() {
    this.initReviews();
  }

  private initReviews(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (!stored) {
      const defaultReviews: Review[] = [
        {
          id: '1',
          quote: "Finspire transformed our legacy system into a high-performance SaaS platform. Their engineering standard is absolute top-tier.",
          author: "Sarah Jenkins",
          role: "CTO, CloudScale Inc",
          logo: "CloudScale",
          isPublished: true
        },
        {
          id: '2',
          quote: "The team delivered our API ecosystem 3 weeks ahead of schedule. The code quality, performance, and documentation were pristine.",
          author: "Marcus Thorne",
          role: "VP of Engineering, Apex Systems",
          logo: "Apex Systems",
          isPublished: true
        },
        {
          id: '3',
          quote: "Exceptional UI/UX and flawless cloud migration. Finspire is our go-to partner for advanced, mission-critical digital engineering.",
          author: "Elena Rostova",
          role: "Founder, Bloom Digital",
          logo: "Bloom Digital",
          isPublished: true
        }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultReviews));
    }
  }

  getReviews(): Review[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  getPublishedReviews(): Review[] {
    return this.getReviews().filter(r => r.isPublished);
  }

  saveReviews(reviews: Review[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reviews));
  }
}
