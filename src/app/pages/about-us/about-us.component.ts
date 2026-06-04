import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit {

  // Statistics counters
  stats = [
    { label: 'Projects Completed', count: 0, target: 5, suffix: '+' },
    { label: 'Happy Clients', count: 0, target: 5, suffix: '+' },
    { label: 'Years Experience', count: 0, target: 2, suffix: '+' },
    { label: 'Team Members', count: 0, target: 5, suffix: '+' }
  ];

  teamMembers = [
    {
      name: 'S.JANARTHANAN',
      position: 'Full Stack Developer',
      description: 'Building scalable and efficient applications.',
      image: 'assets/janaa.png',
      socials: { linkedin: 'https://linkedin.com', github: 'https://github', twitter: 'https://twitter.com' }
    },
    {
      name: 'P.CHAYANKUMAR',
      position: 'Full Stack Developer',
      description: 'Creating secure and user-friendly solutions.',
      image: 'assets/chayan2.png',
      socials: { linkedin: 'https://linkedin.com', github: 'https://github', twitter: 'https://twitter.com' }
    },
    {
      name: 'M.AJEETHKUMAR',
      position: 'Social Media Lead, Graphic Designer, Video Editor',
      description: 'Driving creative content and brand growth.',
      image: 'assets/ajewethkumar.png',
      socials: { linkedin: 'https://linkedin.com', github: 'https://github', twitter: 'https://twitter.com' }
    },
    {
      name: 'P.ALAXSAN',
      position: 'HR',
      description: 'Supporting recruitment and employee engagement.',
      image: 'assets/ALAXSAN.png',
      socials: { linkedin: 'https://linkedin.com', github: 'https://github', twitter: 'https://twitter.com' }
    }
  ];

  values = [
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies to deliver innovative solutions'
    },
    {
      icon: 'fas fa-users',
      title: 'Collaboration',
      description: 'We work closely with our clients to understand their unique needs'
    },
    {
      icon: 'fas fa-award',
      title: 'Excellence',
      description: 'We strive for excellence in every project we undertake'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Integrity',
      description: 'We build trust through transparency and honest communication'
    }
  ];

  // Journey horizontal timeline
  journey = [
    {
      year: '2024',
      title: 'Company Inception',
      description: 'Finspire is founded by a core engineering group focused on bespoke web and cloud platforms.'
    },
    {
      year: '2025',
      title: 'Product Engineering Expansion',
      description: 'Scaled the team to 5 members, completing 5+ major enterprise launches and establishing remote workflows.'
    },
    {
      year: '2026',
      title: 'Global SaaS Focus',
      description: 'Pivot to specialized high-performance product engineering, serving global Silicon Valley startups and corporate platforms.'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.startStatsAnimation();
  }

  private startStatsAnimation(): void {
    setTimeout(() => {
      this.stats.forEach(stat => {
        let current = 0;
        const timer = setInterval(() => {
          current++;
          if (current >= stat.target) {
            stat.count = stat.target;
            clearInterval(timer);
          } else {
            stat.count = current;
          }
        }, 150);
      });
    }, 600);
  }

}
