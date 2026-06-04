import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {

  services = [
    {
      name: 'Web Development',
      icon: 'fas fa-globe',
      description: 'Custom web applications built with modern technologies like Angular, React, and Node.js',
      features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions', 'CMS Development'],
      benefits: 'Accelerate product launches and scale user capacity effortlessly.',
      technologies: ['Angular', 'React.js', 'Node.js', 'PostgreSQL'],
      process: 'Scoping -> Prototyping -> Sprint Builds -> CI/CD Deploy'
    },
    {
      name: 'Mobile App Development',
      icon: 'fas fa-mobile-alt',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: ['Native iOS/Android', 'React Native', 'Flutter', 'App Store Optimization'],
      benefits: 'Engage customers on the go with fluid, 120fps native performance.',
      technologies: ['Flutter', 'Swift', 'Kotlin', 'Firebase'],
      process: 'Wireframes -> API Wiring -> TestFlight Beta -> App Store Release'
    },
    {
      name: 'Cloud Solutions',
      icon: 'fas fa-cloud',
      description: 'Scalable cloud infrastructure and migration services',
      features: ['AWS/Azure/GCP', 'DevOps & CI/CD', 'Microservices', 'Container Orchestration'],
      benefits: 'Achieve 99.99% uptime and slash infrastructure hosting costs.',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      process: 'Audit -> Cloud Architecture Design -> Blue-Green Migration -> Monitoring'
    },
    {
      name: 'Graphics Designs',
      icon: 'fas fa-paint-brush',
      description: 'Professional graphics designs for your business',
      features: ['Logo Design', 'Banner Design', 'Poster Design', 'Business Card Design'],
      benefits: 'Enhance brand authority with high-end premium marketing assets.',
      technologies: ['Figma', 'Photoshop', 'Illustrator'],
      process: 'Concept Mockups -> Client Review -> Asset Rendering -> Vector Export'
    },
    {
      name: 'UI/UX Design',
      icon: 'fas fa-palette',
      description: 'Beautiful and intuitive user experiences that drive engagement',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      benefits: 'Boost user conversion rates by up to 40% with optimized flows.',
      technologies: ['Figma', 'Framer', 'Adobe CC', 'Clash Display'],
      process: 'Discovery -> UX Journey Mapping -> High-Fidelity UI -> Hand-off'
    },
    {
      name: 'Video Editing',
      icon: 'fas fa-video',
      description: 'Professional video editing services for your business',
      features: ['Video Editing', 'Video Production', 'Video Marketing', 'Video Production'],
      benefits: 'Command audience attention and build brand loyalty via visual stories.',
      technologies: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
      process: 'Footage Ingest -> Rough Cut -> Motion graphics -> Audio Mixing'
    },
    {
      name: 'Digital Marketing',
      icon: 'fas fa-bullhorn',
      description: 'Professional digital marketing services for your business',
      features: ['Search Engine Optimization', 'Pay Per Click', 'Social Media Marketing', 'Email Marketing'],
      benefits: 'Generate high-intent organic leads consistently with positive ROI.',
      technologies: ['Google Analytics', 'SEMrush', 'Meta Ads', 'HubSpot'],
      process: 'Competitor Audit -> Content Strategy -> Campaign Launch -> Reports'
    }
  ];

  // Workflow visualization steps
  workflows = [
    { step: '01', title: 'Research & Scoping', desc: 'Understanding your target audience, functional specifications, and scaling demands.' },
    { step: '02', title: 'UI/UX Prototyping', desc: 'Building high-fidelity interactive designs and testing usability before writing code.' },
    { step: '03', title: 'Sprint-Based Engineering', desc: 'Iterative, sprint-based software development with continuous deployments.' },
    { step: '04', title: 'QA & Penetration Audits', desc: 'Testing all modules, API endpoints, load-testing nodes, and running security audits.' },
    { step: '05', title: 'CI/CD Launch & Scaling', desc: 'Deploying to live cloud container arrays with active traffic monitoring.' }
  ];

  // Service Timeline
  timelineItems = [
    { phase: 'Phase 1', title: 'Discovery & Alignment', duration: 'Week 1-2', desc: 'Technical architectural alignment, wireframes, and backlog definitions.' },
    { phase: 'Phase 2', title: 'Design System & Prototypes', duration: 'Week 3-4', desc: 'Interactive UI layout designs and backend schema definitions.' },
    { phase: 'Phase 3', title: 'Development Sprints', duration: 'Week 5-12', desc: 'Core feature coding, daily staging updates, and API wiring.' },
    { phase: 'Phase 4', title: 'Audits & Deployment', duration: 'Week 13-14', desc: 'Performance optimizations, security audits, and production rollout.' }
  ];

  // Comparison columns
  comparisonHeaders = ['Feature', 'Standard Tier', 'Enterprise Tier', 'Finspire Premium'];
  comparisonRows = [
    { feature: 'Custom Codebase', std: '✔', ent: '✔', prem: '✔' },
    { feature: 'Dedicated Project Manager', std: '—', ent: '✔', prem: '✔' },
    { feature: 'Auto-scaling DevOps setup', std: '—', ent: 'Basic', prem: 'Advanced AWS/K8s' },
    { feature: '24/7 SLA Support Response', std: '—', ent: '—', prem: '15-minute response' },
    { feature: 'Penetration Audits', std: '—', ent: 'Annual', prem: 'Quarterly Audits' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
