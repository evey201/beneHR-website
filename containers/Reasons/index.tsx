"use client"
import React from 'react'
import { Users, Clock, Shield } from 'lucide-react'
import { NumberCounter } from '@/components/NumberCounter'
import { motion } from 'motion/react'
import { SlideRight } from '@/utils'

const reasonsData = [
  {
    id: 1,
    icon: Users,
    percentage: 53,
    title: "Increase in employee engagement",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600"
  },
  {
    id: 2,
    icon: Clock,
    percentage: 60,
    title: "Increase in time savings",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    iconColor: "text-orange-600"
  },
  {
    id: 3,
    icon: Shield,
    percentage: 60,
    title: "Increase in security and compliance",
    color: "text-teal-600",
    bgColor: "bg-teal-100",
    iconColor: "text-teal-600"
  }
]

export const ReasonSection = () => {
  return (
    <section className='py-16 px-4 sm:px-6 lg:px-8 bg-background'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12'>
          {/* Left Side - Title and CTA */}
          <div className='flex-1 space-y-6'>
            <motion.button 
              className='px-6 py-3 border border-border rounded-full text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200'
              variants={SlideRight(0.2)}
              initial="hidden"
              animate="visible"
            >
              Request Demo
            </motion.button>
            
            <motion.h2 
              className='text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight'
              variants={SlideRight(0.4)}
              initial="hidden"
              animate="visible"
            >
              Reasons to invest in a cloud HR software like{' '}
              <span className='text-primary'>BeneHR</span>:
            </motion.h2>
          </div>

          {/* Right Side - Statistics */}
          <div className='flex-1'>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12'>
              {reasonsData.map((reason, index) => {
                const IconComponent = reason.icon
                return (
                  <motion.div
                    key={reason.id}
                    className='text-center space-y-4'
                    variants={SlideRight(0.6 + index * 0.2)}
                    initial="hidden"
                    animate="visible"
                  >
                    {/* Icon */}
                    <div className={`w-16 h-16 ${reason.bgColor} rounded-2xl flex items-center justify-center mx-auto`}>
                      <IconComponent className={`w-8 h-8 ${reason.iconColor}`} />
                    </div>
                    
                    {/* Percentage */}
                    <div className='space-y-2'>
                      <div className='text-4xl lg:text-5xl font-bold text-foreground'>
                        <NumberCounter 
                          start={0} 
                          end={reason.percentage} 
                          duration={2.5} 
                        />%
                      </div>
                      <p className='text-sm font-medium text-foreground max-w-[120px] mx-auto leading-tight'>
                        {reason.title}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
