'use client'
import React, { useState } from 'react'
import { Star, Gem, Square, ChevronUp, Info, CircleCheck, XCircle, HelpCircle } from 'lucide-react'

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false)
  const [isComparisonExpanded, setIsComparisonExpanded] = useState(true)

  // Pricing data
  const pricingData = {
    standard: {
      monthly: 14.99,
      annual: 149.99, // 10 months price for annual billing
    },
    premium: {
      monthly: 70.99,
      annual: 709.99, // 10 months price for annual billing
    }
  }

  const getPrice = (plan: 'standard' | 'premium') => {
    return isAnnual ? pricingData[plan].annual : pricingData[plan].monthly
  }

  const getBillingPeriod = () => {
    return isAnnual ? 'year' : 'month'
  }

  // Features comparison data
  const features = [
    { name: 'Dashboard & Inbox', standard: true, premium: true },
    { name: 'Workflows(Tasks & Requests)', standard: true, premium: true },
    { name: 'Employee Management (List, On/Offboarding, Org Chart)', standard: true, premium: true },
    { name: 'Attendance & Absence(sickleaves: OCR + DATEV integration)', standard: true, premium: true },
    { name: 'Schedule (Manual + Automated shift planning)', standard: true, premium: true },
    { name: 'Payroll (DATEV integration) ', standard: true, premium: true },
    { name: 'Reports', standard: true, premium: true },
    { name: 'System Event Log (Admin) ', standard: true, premium: true },
    { name: 'Support ( Email + Phone) ', standard: true, premium: true },
    { name: 'Mobile App (Android & iOS for employees)', standard: true, premium: true },
    { name: 'Surveys', standard: false, premium: true },
    { name: 'Performance Management', standard: false, premium: true },
    { name: 'Expenses Tracking', standard: false, premium: true },
    { name: 'Chatbot', standard: false, premium: true },
  ]

  return (
    <section className='bg-background py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
        {/* <div 
            className='mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground shadow-sm backdrop-blur hover:bg-card transition-colors'
          >
            <HelpCircle className='h-4 w-4' />
            Pricing
          </div> */}
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6'>
            Choose the{' '}
            <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
              Perfect Plan
            </span>{' '}
            for What You're Looking For
          </h1>
          
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Enjoy 30 Days of Freedom - Cancel or Switch Plans Anytime
          </p>
        </div>

        {/* Main Content */}
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
          {/* Left Section */}
          <div className='space-y-8'>
            {/* Star Rating */}
            {/* <div className='flex gap-1'>
              {[...Array(5)].map((_, i) => (
                <Star key={i} className='w-5 h-5 fill-yellow-400 text-yellow-400' />
              ))}
            </div> */}

            {/* Heading */}
            <h2 className='text-3xl lg:text-4xl font-bold text-foreground leading-tight'>
              Select a BeneHR Plan That Matches Your Goals!
            </h2>

            {/* Description */}
            <p className='text-lg text-muted-foreground leading-relaxed'>
              Take control of your projects from start to finish. You'll never miss a step along the way.
            </p>

            {/* Billing Toggle */}
            <div className='flex items-center gap-4'>
              {/* <span className='text-sm text-muted-foreground'>Billing:</span> */}
              <div className='flex bg-muted rounded-lg p-1'>
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    !isAnnual
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Monthly billing
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isAnnual
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Annual billing
                </button>
              </div>
            </div>
          </div>

          {/* Right Section - Pricing Cards */}
          <div className='grid md:grid-cols-2 gap-6'>
            {/* Standard Plan Card */}
            <div className='group bg-card border border-border rounded-xl p-6 space-y-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md relative overflow-hidden'>
            <span className='absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full' />
              {/* Header */}
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center'>
                  <Gem className='w-5 h-5 text-primary' />
                </div>
                <div>
                  <h3 className='text-xl font-bold text-foreground'>Standard</h3>
                  <p className='text-sm text-muted-foreground'>Most Popular</p>
                </div>
              </div>

              {/* Price */}
              <div>
                <div className='flex items-baseline gap-1'>
                  <span className='text-4xl font-bold text-foreground'>€{getPrice('standard')}</span>
                  <span className='text-muted-foreground'>/{getBillingPeriod()}</span>
                </div>
                {isAnnual && (
                  <p className='text-sm text-muted-foreground mt-1'>
                    Save €{(pricingData.standard.monthly * 12 - pricingData.standard.annual).toFixed(2)} per year
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <h4 className='font-semibold text-foreground mb-2'>Include:</h4>
                <p className='text-muted-foreground text-sm leading-relaxed'>
                  Offering all the essentials to get started with efficient task management.
                </p>
              </div>

              {/* CTA Button */}
              <button className='w-full bg-background border border-border text-foreground py-3 px-4 rounded-lg font-medium hover:bg-muted transition-colors'>
                Get started now
              </button>
            </div>

            {/* Premium Plan Card */}
            <div className='group bg-card border border-border rounded-xl p-6 space-y-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md relative overflow-hidden'>
            <span className='absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full' />
              {/* Header */}
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center'>
                  <Square className='w-5 h-5 text-primary' />
                </div>
                <div>
                  <h3 className='text-xl font-bold text-foreground'>Premium</h3>
                  <p className='text-sm text-muted-foreground'>Best Seller</p>
                </div>
              </div>

              {/* Price */}
              <div>
                <div className='flex items-baseline gap-1'>
                  <span className='text-4xl font-bold text-foreground'>€{getPrice('premium')}</span>
                  <span className='text-muted-foreground'>/{getBillingPeriod()}</span>
                </div>
                {isAnnual && (
                  <p className='text-sm text-muted-foreground mt-1'>
                    Save €{(pricingData.premium.monthly * 12 - pricingData.premium.annual).toFixed(2)} per year
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <h4 className='font-semibold text-foreground mb-2'>Include:</h4>
                <p className='text-muted-foreground text-sm leading-relaxed'>
                  It's perfect for scaling teams that require more control and insights into their projects.
                </p>
              </div>

              {/* CTA Button */}
              <button className='w-full bg-background border border-border text-foreground py-3 px-4 rounded-lg font-medium hover:bg-muted transition-colors'>
                Get started now
              </button>
            </div>
          </div>
        </div>

        {/* Features Comparison Section */}
        <div className='mt-24'>
          <div className='bg-card border border-border rounded-xl p-6'>
            {/* Header */}
            <div className='flex items-center justify-between mb-8'>
              <div className='flex items-center gap-3'>
                <div className='w-1 h-8 bg-primary rounded-full'></div>
                <div>
                  <h2 className='text-2xl font-bold text-foreground'>Features Comparison</h2>
                  <p className='text-muted-foreground'>Explore Our Plans</p>
                </div>
              </div>
              <button
                onClick={() => setIsComparisonExpanded(!isComparisonExpanded)}
                className='p-2 hover:bg-muted rounded-lg transition-colors cursor-pointer'
              >
                <ChevronUp className={`w-5 h-5 text-muted-foreground transition-transform ${isComparisonExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Comparison Table */}
            {isComparisonExpanded && (
              <div className='overflow-x-auto'>
                <table className='w-full min-w-[600px]'>
                  <thead>
                    <tr className='border-b border-border'>
                      <th className='text-left py-4 pr-4 sm:pr-8 min-w-[200px]'></th>
                      <th className='text-center py-4 px-2 sm:px-4 min-w-[120px]'>
                        <div className='flex items-center justify-center gap-1 sm:gap-2'>
                          <div className='w-5 h-5 sm:w-6 sm:h-6 bg-primary/20 rounded flex items-center justify-center'>
                            <Gem className='w-3 h-3 sm:w-4 sm:h-4 text-primary' />
                          </div>
                          <span className='font-semibold text-foreground text-sm sm:text-base'>Standard</span>
                        </div>
                      </th>
                      <th className='text-center py-4 px-2 sm:px-4 min-w-[120px]'>
                        <div className='flex items-center justify-center gap-1 sm:gap-2'>
                          <div className='w-5 h-5 sm:w-6 sm:h-6 bg-primary/20 rounded flex items-center justify-center'>
                            <Square className='w-3 h-3 sm:w-4 sm:h-4 text-primary' />
                          </div>
                          <span className='font-semibold text-foreground text-sm sm:text-base'>Premium</span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, index) => (
                      <tr key={index} className='border-b border-border/50'>
                        <td className='py-3 sm:py-4 pr-2 sm:pr-8 min-w-[200px]'>
                          <div className='flex items-center gap-1 sm:gap-2'>
                            <Info className='w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0' />
                            <span className='text-foreground text-sm sm:text-base leading-tight'>{feature.name}</span>
                          </div>
                        </td>
                        <td className='text-center py-3 sm:py-4 px-1 sm:px-4 min-w-[120px]'>
                          {feature.standard ? (
                            <div className='flex items-center justify-center'>
                            <CircleCheck className='w-4 h-4 sm:w-5 sm:h-5 text-green-600' />
                          </div>
                          ) : (
                            <div className='flex items-center justify-center'>
                              <XCircle className='w-4 h-4 sm:w-5 sm:h-5 text-red-600' />
                            </div>
                          )}
                        </td>
                        <td className='text-center py-3 sm:py-4 px-1 sm:px-4 min-w-[120px]'>
                          {feature.premium ? (
                            <div className='flex items-center justify-center'>
                              <CircleCheck className='w-4 h-4 sm:w-5 sm:h-5 text-green-600' />
                            </div>
                          ) : (
                            <div className='flex items-center justify-center'>
                              <XCircle className='w-4 h-4 sm:w-5 sm:h-5 text-red-600' />
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
