"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Globe, Phone, Mail } from 'lucide-react'
import logo from '@/public/logo.png'
import { ModeToggle } from '../ButtonType'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-background border-t border-border'>
      {/* Main Footer Content */}
      <div className='max-w-screen-xl mx-auto px-4 md:px-12 py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>

          {/* Left Branding Section */}
          <div className='lg:col-span-4'>
            <div className='mb-8'>
              <h2 className='text-3xl lg:text-4xl font-bold text-primary leading-tight mb-4'>
                BeneHR
                <br />
                Lorem
                <br />
                Ipsum
                <br />
                Dolor
              </h2>
            </div>
          </div>

          {/* Right Content - Two Rows */}
          <div className='lg:col-span-8'>
            {/* Top Row */}
            <div className='grid grid-cols-2 md:grid-cols-3 gap-8 mb-8'>

              {/* Company */}
              <div>
                <h3 className='text-lg font-semibold text-card-foreground mb-4'>Company</h3>
                <ul className='space-y-3'>
                  <li><Link href='/#about' className='text-muted-foreground hover:text-primary transition-colors' passHref>About</Link></li>
                  <li><Link href='/#features' className='text-muted-foreground hover:text-primary transition-colors' passHref>Features</Link></li>
                  <li><Link href='/pricing' className='text-muted-foreground hover:text-primary transition-colors'>Pricing</Link></li>
                </ul>
              </div>

              {/* Getting Started */}
              <div>
                <h3 className='text-lg font-semibold text-card-foreground mb-4'>Getting Started</h3>
                <ul className='space-y-3'>
                  <li><Link href='/#faq' className='text-muted-foreground hover:text-primary transition-colors' passHref>FAQ</Link></li>
                  <li><Link href='/#sales' className='text-muted-foreground hover:text-primary transition-colors' passHref>Sales</Link></li>
                </ul>
              </div>

              {/* connect */}
              <div>
                <h3 className='text-lg font-semibold text-card-foreground mb-4'>Connect</h3>
                <ul className='space-y-3'>
                  <li>
                    <a href='https://linkedin.com' target='_blank' rel='noopener noreferrer' className='text-muted-foreground hover:text-primary transition-colors'>
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href='https://facebook.com' target='_blank' rel='noopener noreferrer' className='text-muted-foreground hover:text-primary transition-colors'>
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' className='text-muted-foreground hover:text-primary transition-colors'>
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className='text-lg font-semibold text-card-foreground mb-4'>Legal</h3>
                <ul className='space-y-3'>
                  <li><Link href='/terms' className='text-muted-foreground hover:text-primary transition-colors'>Terms</Link></li>
                  <li><Link href='/privacy' className='text-muted-foreground hover:text-primary transition-colors'>Privacy Policy</Link></li>
                </ul>
              </div>


              {/* Contact Sales */}
              <div>
                <h3 className='text-lg font-semibold text-card-foreground mb-4'>Contact Sales</h3>
                <ul className='space-y-3'>
                  <li className='text-muted-foreground flex items-center gap-2'>
                    <Phone className='h-4 w-4' />
                    <a href='tel:+9891234567' className='hover:text-primary transition-colors'>
                      +1 (989) 123-4567
                    </a>
                  </li>
                  <li className='text-muted-foreground flex items-center gap-2'>
                    <Mail className='h-4 w-4' />
                    <a href='mailto:sales@benehr.com?subject=Inquiry%20about%20BeneHR' className='hover:text-primary transition-colors'>
                      sales@benehr.com
                    </a>
                  </li>
                  {/* <li>
                    <Link href='/contact' className='text-muted-foreground hover:text-primary transition-colors'>
                      Contact Form
                    </Link>
                  </li> */}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-border'>
        <div className='max-w-screen-xl mx-auto px-4 md:px-12 py-6'>
          <div className='flex flex-row md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground'>
            <div className='flex flex-wrap items-center gap-4'>
              <span>© {currentYear}, BeneHR Ltd. All rights reserved</span>
            </div>

            <div className='flex items-center gap-4'>
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}