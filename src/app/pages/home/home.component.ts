import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { WorksService } from 'src/app/services/works.service';
import { ReviewService } from 'src/app/services/review.service';
import { gsap } from 'gsap';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  
  @ViewChild('servicesWrapper', { static: false }) wrapper!: ElementRef;

  // Restore the original services list for the rotating hero wheel
  services = [
    { name: 'Video Editing', icon: 'fas fa-video', link: '/services', ariaLabel: 'Video Editing - Professional video editing services', description: 'Professional video editing services tailored to your needs', colorClass: 'service-video' },
    { name: 'Digital Marketing', icon: 'fas fa-bullhorn', link: '/services', ariaLabel: 'Digital Marketing - Comprehensive digital marketing solutions', description: 'Professional digital marketing services tailored to your needs', colorClass: 'service-marketing' },
    { name: 'Graphics Designs', icon: 'fas fa-paint-brush', link: '/services', ariaLabel: 'Graphics Design - Creative graphic design services', description: 'Professional graphics designs services tailored to your needs', colorClass: 'service-graphics' },
    { name: 'UI/UX Designs', icon: 'fas fa-palette', link: '/services', ariaLabel: 'UI/UX Design - User interface and experience design', description: 'Professional ui/ux designs services tailored to your needs', colorClass: 'service-uiux' },
    { name: 'Web Development', icon: 'fas fa-globe', link: '/services', ariaLabel: 'Web Development - Modern web development solutions', description: 'Professional web development services tailored to your needs', colorClass: 'service-web' },
    { name: '24/7 Support', icon: 'fas fa-headset', link: '/contact-us', ariaLabel: '24/7 Support - Round the clock support services', description: 'Professional 24/7 support services tailored to your needs', colorClass: 'service-support' }
  ];

  // Marquee trust bar logos
  trustLogos = [
    { name: 'Angular', icon: 'fab fa-angular' },
    { name: 'TypeScript', icon: 'fas fa-file-code' },
    { name: 'Firebase', icon: 'fas fa-fire' },
    { name: 'AWS', icon: 'fab fa-aws' },
    { name: 'Docker', icon: 'fab fa-docker' },
    { name: 'PostgreSQL', icon: 'fas fa-database' }
  ];

  clients = [
    { name: 'Client 1', logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766652299/og-image_kxqn38.png' },
    { name: 'Client 2', logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766652400/Logo_2_gcjobz.png' },
    { name: 'Client 3', logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766653056/Aura_Water_Management_7_tx2yuv.png' },
    { name: 'Client 4', logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766657309/Aura_Water_Management_8_rufscf.png'},
    { name: 'Client 5', logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766657455/WhatsApp_Image_2025-06-01_at_20.02.08_6c014f23_m4hd5d.jpg' },
  ];

  works = [
    { 
      title: 'Grand Pittu',
      category: 'Web Development',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1759299763/ozs1sl04jmyslhhq2ort.png',
      logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766653190/7572c9f2-a406-4a68-9b61-47148632c93e-converted_mmhazx.png'
    },
    { 
      title: 'Aura Water Management',
      category: 'Web Development',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766665510/AuraWater_osoflw.png',
      logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766664881/aura_logo_fjkmk0.png'
    },
    { 
      title: 'Grace Home Renovation',
      category: 'Web Development',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766665573/GraceHomeReno_ela64s.png',
      logo: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766665644/Screenshot_2025-12-14_233145_fuszyr.png'
    }
  ];

  // Success Metrics
  metrics = [
    { label: 'Projects Delivered', count: 0, target: 150, suffix: '+' },
    { label: 'System Uptime', count: 0, target: 99, suffix: '.99%' },
    { label: 'Revenue Generated', count: 0, target: 12, suffix: 'M+' },
    { label: 'API Requests', count: 0, target: 50, suffix: 'M+' }
  ];

  // Testimonials
  testimonials: any[] = [];
  activeTestimonial = 0;

  // About section stats
  aboutStats = [
    { label: 'Projects Completed', count: 0, target: 5, suffix: '+', icon: 'fas fa-project-diagram' },
    { label: 'Happy Clients', count: 0, target: 5, suffix: '+', icon: 'fas fa-smile-beam' },
    { label: 'Years Experience', count: 0, target: 2, suffix: '+', icon: 'fas fa-calendar-check' },
    { label: 'Team Members', count: 0, target: 5, suffix: '+', icon: 'fas fa-users' }
  ];

  recentWorks: any[] = [];
  isLoading = true;

  private rotationDegree = 0;
  private radius = 200;
  hoveredService: any = null;

  constructor(
    private router: Router,
    private worksService: WorksService,
    private reviewService: ReviewService
  ) { }

  ngOnInit(): void {
    // Default previous reviews
    const defaultReviews = [
      {
        quote: "Finspire transformed our legacy system into a high-performance SaaS platform. Their engineering standard is absolute top-tier.",
        author: "Sarah Jenkins",
        role: "CTO, CloudScale Inc",
        logo: "CloudScale"
      },
      {
        quote: "The team delivered our API ecosystem 3 weeks ahead of schedule. The code quality, performance, and documentation were pristine.",
        author: "Marcus Thorne",
        role: "VP of Engineering, Apex Systems",
        logo: "Apex Systems"
      },
      {
        quote: "Exceptional UI/UX and flawless cloud migration. Finspire is our go-to partner for advanced, mission-critical digital engineering.",
        author: "Elena Rostova",
        role: "Founder, Bloom Digital",
        logo: "Bloom Digital"
      }
    ];

    // Get dynamically published reviews from admin
    const publishedReviews = this.reviewService.getPublishedReviews();

    // Merge them together (filter out duplicates if any match exactly by quote)
    const dynamicQuotes = new Set(publishedReviews.map(r => r.quote));
    const uniqueDefaults = defaultReviews.filter(r => !dynamicQuotes.has(r.quote));

    this.testimonials = [...uniqueDefaults, ...publishedReviews];

    this.loadRecentWorks();
    this.startMetricsAnimation();
    this.startAboutStatsAnimation();
  }

  ngAfterViewInit(): void {
    this.positionServices();
    this.animate();
    this.initCardTilt();
    
    // Reposition services on window resize
    window.addEventListener('resize', () => {
      this.positionServices();
    });
  }

  // Position services items in a circle
  positionServices(): void {
    if (!this.wrapper) return;
    const wrapperEl = this.wrapper.nativeElement;
    const servicesEls = wrapperEl.querySelectorAll('.service');
    const centerX = wrapperEl.offsetWidth / 2;
    const centerY = wrapperEl.offsetHeight / 2;

    // Adjust radius based on screen size
    const containerWidth = wrapperEl.offsetWidth;
    let adjustedRadius = this.radius;
    
    if (containerWidth <= 280) {
      adjustedRadius = 110; // Very small mobile
    } else if (containerWidth <= 350) {
      adjustedRadius = 140; // Small mobile
    } else if (containerWidth <= 400) {
      adjustedRadius = 160; // Medium mobile
    } else {
      adjustedRadius = this.radius; // Desktop
    }

    servicesEls.forEach((serviceEl: any, index: number) => {
      const angle = (index / servicesEls.length) * 2 * Math.PI;
      const x = centerX + adjustedRadius * Math.cos(angle) - serviceEl.offsetWidth / 2;
      const y = centerY + adjustedRadius * Math.sin(angle) - serviceEl.offsetHeight / 2;
      serviceEl.style.left = `${x}px`;
      serviceEl.style.top = `${y}px`;
    });
  }

  // Animate the rotation loop
  animate(): void {
    if (!this.wrapper) return;
    const wrapperEl = this.wrapper.nativeElement;
    const servicesEls = wrapperEl.querySelectorAll('.service');

    const animateFrame = () => {
      if (!this.wrapper) return;
      this.rotationDegree = (this.rotationDegree + 0.25) % 360;
      wrapperEl.style.transform = `rotate(${this.rotationDegree}deg)`;
      
      const uprightBiasDeg = 5; 
      servicesEls.forEach((serviceEl: any) => {
        const hovered = serviceEl.classList.contains('hovered');
        serviceEl.style.transform = `rotate(${-this.rotationDegree - uprightBiasDeg}deg) scale(${hovered ? 1.15 : 1}) rotateX(10deg) rotateY(10deg)`;
      });
      requestAnimationFrame(animateFrame);
    };

    animateFrame();
  }

  // Navigation action
  navigate(link: string): void {
    this.router.navigate([link]);
  }

  // Spotlight mouse track for background and bento-cards
  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    const spotlight = document.querySelector('.hero-spotlight') as HTMLElement;
    if (spotlight) {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }

    const cards = document.querySelectorAll('.service-modern-card, .success-card, .testimonial-card') as NodeListOf<HTMLElement>;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  }

  // Load portfolio recent works
  loadRecentWorks(): void {
    this.worksService.getRecentWorks(3).subscribe({
      next: (works) => {
        this.recentWorks = works;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading works:', error);
        this.isLoading = false;
      }
    });
  }

  navigateToWorks(workId?: number): void {
    if (workId) {
      this.router.navigate(['/works'], { queryParams: { featured: workId } });
    } else {
      this.router.navigate(['/works']);
    }
  }

  getWorkTags(tags: string[]): string {
    return tags.slice(0, 2).join(' • ');
  }

  // Testimonial Carousel Actions
  setTestimonial(index: number): void {
    this.activeTestimonial = index;
  }

  nextTestimonial(): void {
    this.activeTestimonial = (this.activeTestimonial + 1) % this.testimonials.length;
  }

  prevTestimonial(): void {
    this.activeTestimonial = (this.activeTestimonial - 1 + this.testimonials.length) % this.testimonials.length;
  }

  // Animate numbers from 0 to target
  private startMetricsAnimation(): void {
    setTimeout(() => {
      this.metrics.forEach(metric => {
        let current = 0;
        const step = Math.ceil(metric.target / 60); 
        const timer = setInterval(() => {
          current += step;
          if (current >= metric.target) {
            metric.count = metric.target;
            clearInterval(timer);
          } else {
            metric.count = current;
          }
        }, 20);
      });
    }, 800);
  }

  // 3D Magnetic Mouse Tilt Effect using GSAP
  initCardTilt(): void {
    const cards = document.querySelectorAll('.service-modern-card');
    cards.forEach((cardEl: any) => {
      cardEl.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = cardEl.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Dynamic tilt angles (softer values for micro-interactions)
        const tiltX = (y - centerY) / 8;
        const tiltY = -(x - centerX) / 12;
        
        gsap.to(cardEl, {
          rotationX: tiltX,
          rotationY: tiltY,
          transformPerspective: 1000,
          ease: 'power2.out',
          duration: 0.4
        });
      });
      
      cardEl.addEventListener('mouseleave', () => {
        gsap.to(cardEl, {
          rotationX: 0,
          rotationY: 0,
          ease: 'power2.out',
          duration: 0.6
        });
      });
    });
  }

  // About section stats animation
  private startAboutStatsAnimation(): void {
    setTimeout(() => {
      this.aboutStats.forEach(stat => {
        let current = 0;
        const timer = setInterval(() => {
          current++;
          if (current >= stat.target) {
            stat.count = stat.target;
            clearInterval(timer);
          } else {
            stat.count = current;
          }
        }, 200);
      });
    }, 1000);
  }
}
