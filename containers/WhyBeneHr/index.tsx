"use client"
import React from 'react'
import { HelpCircle, Workflow, Database, LineChart, ShieldCheck, Zap, Users, Target, TrendingUp } from 'lucide-react'
import { motion } from 'motion/react'

const whyData = [
  {
    icon: Workflow,
    title: 'Automate HR workflows',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
  },
  {
    icon: Database,
    title: 'Single source of truth',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
  },
  {
    icon: LineChart,
    title: 'Insights that matter',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-grade security',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
  }
]


export const WhySection = () => {
  return (
    <section id='whyBeneHr' className='py-16 px-4 sm:px-6 lg:px-8 bg-background'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section with Fade Up Animation */}
        <motion.div 
          className='mx-auto max-w-3xl text-center'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.div 
            className='mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground shadow-sm backdrop-blur hover:bg-card transition-colors'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <HelpCircle className='h-4 w-4' />
            Why BeneHR
          </motion.div>
          <motion.h2 
            className='text-3xl sm:text-4xl font-semibold tracking-tight text-foreground'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            Why teams choose us
          </motion.h2>
          <motion.p 
            className='mt-3 text-base text-muted-foreground'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* A modern HRIS that removes manual work, centralizes people data, and gives leaders clarity to move faster. */}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          </motion.p>
        </motion.div>

        {/* Cards Grid with Staggered Fade Up Animation */}
        <motion.div 
          className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          {whyData.map((item, index) => {
            const IconComponent = item.icon
            return (
              <motion.div 
                key={index}
                className='group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md relative overflow-hidden'
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.6 + (index * 0.2), 
                  ease: [0.4, 0, 0.2, 1] 
                }}
              >
                <span className='absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full' />
                <div className='mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
                  <IconComponent className='h-5 w-5' />
                </div>
                <h3 className='text-lg font-medium tracking-tight text-foreground'>{item.title}</h3>
                <p className='mt-2 text-sm text-muted-foreground'>
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
