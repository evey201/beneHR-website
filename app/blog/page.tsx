"use client"
import React, { useState } from 'react'
import { FileText, Search, Grid3X3, List, Calendar, Rocket, Lightbulb, Building, Leaf, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { SlideRight } from '@/utils'

const Blog = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedYear, setSelectedYear] = useState('All')

  const articles = [
    {
      id: 1,
      title: "Meet all the new Stack: The documentation platform you know, made effortless with AI",
      description: "Helping teams document knowledge and create public docs that are easy to find, navigate, and maintain.",
      category: "Product Updates",
      categoryIcon: Rocket,
      date: "Feb 24, 2024",
      image: "/api/placeholder/400/250",
      featured: true
    },
    {
      id: 2,
      title: "Using heatmaps to improve your website's UX: 5 ways to get started",
      description: "Factors impacting user experience and visualizing interactions with heatmaps to optimize your digital presence.",
      category: "Productivity",
      categoryIcon: Leaf,
      date: "Feb 10, 2024",
      image: "/api/placeholder/400/250",
      featured: true
    },
    {
      id: 3,
      title: "How to create a cohesive omnichannel experience in the buying process",
      description: "The term 'omnichannel' and its role in modern retail strategy for seamless customer experiences.",
      category: "Spotlight",
      categoryIcon: Lightbulb,
      date: "Jan 24, 2023",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 4,
      title: "The power and business value of visual communication",
      description: "AI's impact on visual communication and streamlining processes for better business outcomes.",
      category: "Productivity",
      categoryIcon: Leaf,
      date: "Jan 24, 2023",
      image: "/api/placeholder/400/250",
      featured: false
    },
    {
      id: 5,
      title: "The Rise of AI in Everyday Life: Transforming the Norm",
      description: "How AI has subtly changed daily routines, from smart speakers to algorithms shaping our decisions.",
      category: "Spotlight",
      categoryIcon: Lightbulb,
      date: "Jan 24, 2023",
      image: "/api/placeholder/400/250",
      featured: false
    }
  ]

  const years = ['All', '2024', '2023', '2022', '2021']

  return (
    <section className='bg-background py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          {/* <motion.div 
            className='mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground shadow-sm backdrop-blur hover:bg-card transition-colors'
            variants={SlideRight(0.2)}
            initial="hidden"
            animate="visible"
          >
            <FileText className='h-4 w-4' />
            Blog
          </motion.div> */}
          
          <motion.h1 
            className='text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6'
            variants={SlideRight(0.4)}
            initial="hidden"
            animate="visible"
          >
            Insight and Updates
          </motion.h1>
          
          <motion.p 
            className='text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed'
            variants={SlideRight(0.6)}
            initial="hidden"
            animate="visible"
          >
            A collection of hand-picked articles by our team. Deep dives,<br />
            insights, and honest advice to navigate the HR landscape.
          </motion.p>
        </div>

        <div>
          <div className='mb-8'>
            <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>All Articles</h2>
            <p className='text-muted-foreground max-w-2xl'>
              Our latest articles and updates.
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8'>
            <div className='flex items-center gap-2'>
              {/* <span className='text-sm text-muted-foreground mr-2'>View:</span> */}
              <div className='flex bg-muted rounded-lg p-1'>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    viewMode === 'grid'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Grid3X3 className='w-4 h-4' />
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    viewMode === 'list'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <List className='w-4 h-4' />
                  List
                </button>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <span className='text-sm text-muted-foreground mr-2'>Year:</span>
              <div className='flex gap-2 flex-wrap'>
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                      selectedYear === year
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <Calendar className='w-4 h-4' />
                    {year}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-0'
          }`}>
            {articles.map((article, index) => (
              <article
                key={article.id}
                className={`${
                  viewMode === 'grid'
                    ? `bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group ${
                        article.featured ? 'md:col-span-1 lg:col-span-1' : ''
                      }`
                    : `rounded-lg hover:border-primary/50 hover:translate-x-2 hover:shadow-md transition-all duration-300 group cursor-pointer ${
                        index > 0 ? 'border-t border-border' : ''
                      }`
                }`}
              >
                {viewMode === 'grid' ? (
                  <>
                    <div className='relative overflow-hidden aspect-[4/3]'>
                      <div className='w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center'>
                        <div className='text-center'>
                          <div className='w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center'>
                            <article.categoryIcon className='w-8 h-8 text-primary-foreground' />
                          </div>
                          <p className='text-sm text-muted-foreground'>Article Preview</p>
                        </div>
                      </div>
                    </div>

                    <div className='p-6'>
                      <div className='flex items-center gap-2 text-sm text-muted-foreground mb-3'>
                        <article.categoryIcon className='w-4 h-4' />
                        <span>{article.category}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                      </div>

                      <h3 className='text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2'>
                        {article.title}
                      </h3>

                      <p className='text-muted-foreground mb-4 line-clamp-3'>
                        {article.description}
                      </p>

                      <a 
                        href={`/blog/${article.id}`}
                        className='inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium'
                      >
                        Learn More
                        <ArrowRight className='w-4 h-4' />
                      </a>
                    </div>
                  </>
                ) : (
                  <a href={`/blog/${article.id}`} className='block p-6'>
                    <div className='relative'>
                      <div className='absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                      
                      <div className='pl-4'>
                        <h3 className='text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2'>
                          {article.title}
                        </h3>
                        
                        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                          <article.categoryIcon className='w-4 h-4' />
                          <span>{article.category}</span>
                          <span>•</span>
                          <span>{article.date}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog
