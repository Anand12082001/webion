'use client'

import Image from 'next/image'

const projects = [
  {
    title: 'Noura Skincare',
    category: 'Brand Identity + Web',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
    year: '2024',
  },
  {
    title: 'Meridian Finance',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    year: '2024',
  },
  {
    title: 'Volta Electric',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
    year: '2023',
  },
  {
    title: 'Silo Architecture',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    year: '2023',
  },
  {
    title: 'Grove Coffee Co.',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    year: '2023',
  },
  {
    title: 'Celeste Fashion',
    category: 'E-Commerce + UI/UX',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    year: '2022',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <span className="section-label">Our Work</span>
          <div className="section-title-row">
            <h2 className="section-title light">
              Work we&apos;re<br /><span className="accent">proud</span> of.
            </h2>
            <a href="#contact" className="portfolio-link">
              Start a project &#8594;
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={project.title} className={`portfolio-card ${index === 0 || index === 5 ? 'portfolio-card-wide' : ''}`}>
              <div className="portfolio-img-wrap">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="portfolio-img"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="portfolio-overlay" />
                <div className="portfolio-info">
                  <span className="portfolio-category">{project.category}</span>
                  <h3 className="portfolio-name">{project.title}</h3>
                  <span className="portfolio-year">{project.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
