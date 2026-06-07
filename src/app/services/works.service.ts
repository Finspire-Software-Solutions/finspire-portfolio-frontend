import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, map, Observable, of, switchMap } from 'rxjs';
import { ProjectService } from './project.service';

export interface Work {
  id: number;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  description: string;
  client: string;
  appUrl: string;
  year: string;
  duration: string;
  teamSize: string;
  services: string[];
  tags: string[];
  challenge: string;
  solution: string;
  results: string;
}

@Injectable({
  providedIn: 'root'
})
export class WorksService {

  constructor(private projectService: ProjectService) { }

  // These are the default static works. We will merge backend projects into this.
  private staticWorks: Work[] = [
    {
      id: 1,
      title: 'Hotel Management System',
      category: 'Web Development',
      image: '/assets/grandpittu.png',
      excerpt: 'A responsive hotel booking system with advanced features, enabling real-time reservations, admin management, and efficient content control.',
      description: 'Developed a hotel table booking and management system that allows users to reserve tables based on their specific requirements such as date, time, and party size. The platform includes an admin panel where bookings can be reviewed, approved, or rejected in real time. Integrated a CMS to enable administrators to manage hotel content, availability, and booking rules efficiently, ensuring smooth operations and an improved customer experience.',
      client: 'Mr.Theepan',
      appUrl: 'https://grandpittu.lk',
      year: '2024',
      duration: '6 months',
      teamSize: '2 members',
      services: ['Web Development', 'UI/UX Design', 'Backend API'],
      tags: ['React.js', 'Spring Boot', 'MySQL', 'AWS', 'WebSocket'],
      challenge: 'The hotel had no centralized system for table reservations, leading to overbooking and inconsistent reservation flows for customers.',
      solution: 'We engineered a responsive React interface connected to a Spring Boot backend, implementing WebSockets for instant table status syncs and a clean dashboard for managers.',
      results: 'Over 85% of reservations are now automated, leading to zero overbookings and a 30% increase in seating optimization.'
    },
    {
      id: 2,
      title: 'Ceylon Choice Portfolio Website',
      category: 'Branding',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766843334/Screenshot_2025-12-27_191739_yfg7dr.png',
      excerpt: '"Comprehensive brand and digital identity for Ceylon Choice, showcasing food manufacturing and international trade between Sri Lanka, India, France, and the UK.',
      description: 'Developed a portfolio website for Ceylon Choice, showcasing the company’s food manufacturing capabilities and international trade operations. The website highlights their production of food products and the import of vegetables, fish, meat, and fruits from Sri Lanka and India for distribution in France and the UK. Designed to present the brand, product range, and market presence with a clear, informative, and visually engaging layout.',
      client: 'Mr.Ceylon Choice',
      appUrl: 'https://ceylonchoice.com',
      year: '2024',
      duration: '4 months',
      teamSize: '3 members',
      services: [],
      tags: ['React.js', 'SCSS', 'Figma', 'Cloudflare'],
      challenge: 'Ceylon Choice operated internationally across 4 countries but lacked a unified digital portfolio to present their food import/export capabilities to commercial partners.',
      solution: 'We designed a premium interactive showcase highlighting their food supply chain, export compliance standards, and product catalogs with a modern layout.',
      results: 'Established a premium digital presence that led to 14 new commercial distribution inquiries in Europe within the first month.'
    },
    {
      id: 3,
      title: 'Aura Water Management',
      category: 'Branding',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766665510/AuraWater_osoflw.png',
      excerpt: 'Complete brand identity for Aura Water Management, featuring a platform for efficient water monitoring, real-time analytics, and sustainable resource management.',
      description: 'Developed a comprehensive platform for Aura Water Management, enabling efficient monitoring and management of water resources. The system includes real-time data tracking, reporting, and analytics tools to optimize water usage and ensure sustainable practices for residential and commercial clients. Designed with a user-friendly interface for both administrators and end-users to track water consumption and manage resources effectively.',
      client: 'Mr.Aura',
      appUrl: 'https://aurawaterpvt.com',
      year: '2024',
      duration: '5 months',
      teamSize: '4 members',
      services: [],
      tags: ['React.js', 'Firebase', 'IoT APIs', 'Chart.js'],
      challenge: 'The client needed a scalable dashboard to monitor water consumption from diverse sensor arrays and alert operators about system leaks.',
      solution: 'We constructed a real-time monitoring center using Firebase for live data streams, coupled with clean visual charts detailing sensor values.',
      results: 'Operators now detect pipeline leaks in under 5 minutes, saving millions of gallons of water and boosting customer system efficiency by 40%.'
    },
    {
      id: 4,
      title: 'Grace Home Renovation Portfolio Website',
      category: 'Branding',
      image: 'https://res.cloudinary.com/dc7gkgjja/image/upload/v1766665573/GraceHomeReno_ela64s.png',
      excerpt: 'Complete brand identity for Grace Home Renovation, featuring a portfolio and service management website showcasing renovation projects and home improvement services.',
      description: 'Built a portfolio and service management website for Grace Home Renovation, showcasing their renovation projects and home improvement services. The platform allows potential clients to view completed projects, explore service offerings, and contact the company for consultations. Integrated a CMS for easy management of project galleries, service details, and client inquiries, ensuring a seamless user experience.',
      client: 'Mr.Grace Home Renovation',
      appUrl: 'https://gracehomereno.com',
      year: '2024',
      duration: '3 months',
      teamSize: '2 members',
      services: [],
      tags: ['Angular', 'Firebase', 'SCSS', 'Google Analytics'],
      challenge: 'Grace Home Renovation needed to showcase high-resolution project images on a fast, mobile-friendly interface to secure regional renovation bids.',
      solution: 'We engineered a highly optimized Angular platform with lazy-loaded image grids, compression routines, and a simple custom CMS to upload projects.',
      results: 'Increased mobile loading speed by 60%, resulting in a 2.5x rise in organic online consultations and estimate requests.'
    }
  ];

  // Private helper to fetch and merge works
  private getMergedWorks(): Observable<Work[]> {
    return this.projectService.getPublishedProjects().pipe(
      map(projects => {
        const mappedProjects: Work[] = projects.map(p => ({
          id: p.id! + 1000, // Offset IDs to avoid collision with static works
          title: p.name,
          category: p.category || 'Uncategorized',
          image: p.attachment || '/assets/default-project.png',
          excerpt: p.description || 'A detailed case study of the project.',
          description: p.requirements || p.description || '',
          client: p.client || p.assignedTo?.name || 'Internal',
          appUrl: p.appUrl || '#',
          year: p.year || new Date().getFullYear().toString(),
          duration: p.duration || 'Ongoing',
          teamSize: p.teamSize || '1 member',
          services: p.services ? p.services.split(',').map(s => s.trim()) : [],
          tags: p.tags ? p.tags.split(',').map(t => t.trim()) : [],
          challenge: p.challenge || 'Streamlining processes and delivering efficient results.',
          solution: p.solution || 'A custom-built solution catering specifically to these requirements.',
          results: p.results || 'Successfully delivered the milestone objectives.'
        }));
        // Merge mapped backend projects with static works
        return [...mappedProjects, ...this.staticWorks];
      })
    );
  }

  getRecentWorks(count: number): Observable<Work[]> {
    return this.getMergedWorks().pipe(
      map(works => works.slice(0, count))
    );
  }

  getAllWorks(): Observable<Work[]> {
    return this.getMergedWorks();
  }

  getWorkById(id: number): Observable<Work | undefined> {
    return this.getMergedWorks().pipe(
      map(works => works.find(w => w.id === id))
    );
  }

  getWorksByCategory(category: string): Observable<Work[]> {
    return this.getMergedWorks().pipe(
      map(works => category === 'all' ? works : works.filter(w => w.category === category))
    );
  }
}
