"use client"
import React from 'react'
import { Rocket, Play, Home, Users, Settings, BarChart3, UserCheck } from 'lucide-react';
import Image from 'next/image'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import { useTabContext } from '@/contexts/TabContext'
import { motion } from 'motion/react'
import { SlideRight } from '@/utils'

export const Hero = () => {
	const { selectedTab, setSelectedTab } = useTabContext()
	
	return (
		<section className=' bg-background py-4 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-7xl mx-auto'>
				<div className='hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center lg:min-h-[50vh]'>
					<div className='space-y-8'>
						<motion.h1 
							variants={SlideRight(0.4)} 
							className='text-5xl xl:text-6xl font-bold text-foreground leading-tight dark:text-white'
							initial="hidden"
							animate="visible"
						>
							Reimagine HR with <br />
							<span className='block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>Intelligent Automation</span>
						</motion.h1>
						
						<motion.p 
							variants={SlideRight(0.6)} 
							className='text-lg text-muted-foreground max-w-lg leading-relaxed'
							initial="hidden"
							animate="visible"
						>
                        Transform your people operations with our interconnected platform. Automate workflows, enhance experiences, and unlock insights that drive growth.
						</motion.p>
						
						{/* CTA Buttons */}
						<motion.div
							variants={SlideRight(0.6)} 
							className='flex gap-4'
							initial="hidden"
							animate="visible"
						>
							<motion.button 
								className='nav-cta flex items-center gap-2'
							>
								<Rocket className='w-5 h-5' />
								Get started
							</motion.button>
						</motion.div>
						
						{/* Feature Navigation Tabs
						<TabGroup selectedIndex={selectedTab} onChange={setSelectedTab}>
							<TabList className="flex gap-2 flex-wrap">
								<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
									<Home className='w-4 h-4' />
									Home
								</Tab>
								<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
									<Users className='w-4 h-4' />
									People
								</Tab>
								<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
									<Settings className='w-4 h-4' />
									Automation
								</Tab>
								<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
									<BarChart3 className='w-4 h-4' />
									Analytics
								</Tab>
								<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
									<UserCheck className='w-4 h-4' />
									Headcount
								</Tab>
							</TabList>
						</TabGroup> */}
					</div>
					
					{/* Right Column - Image Collage */}
					<div className='relative'>
						{/* Main Image */}
						<motion.div 
						className='relative rounded-2xl overflow-hidden mb-4'
						initial={{ opacity: 0, x: 200 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
						>
							<div className='aspect-[4/3] bg-secondary rounded-2xl flex items-center justify-center'>
								<div className='text-foreground text-center'>
									<div className='w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center'>
										<Settings className='w-8 h-8 text-primary-foreground' />
									</div>
									<p className='text-sm text-muted-foreground'>Dashboard Preview</p>
								</div>
							</div>
							{/* AI Insights Badge */}
							{/* <div className='absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-lg text-sm flex items-center gap-1'>
								<Settings className='w-4 h-4' />
								AI insights
							</div> */}
						</motion.div>
						
						{/* Testimonial Overlay */}
						{/* <div className='absolute bottom-4 left-4 right-4 bg-card text-card-foreground rounded-xl p-4 shadow-lg border border-border'>
							<p className='font-medium mb-2'>"Onboarding time cut in half."</p>
							<div className='flex items-center gap-3'>
								<div className='w-8 h-8 bg-muted rounded-full' />
								<div>
									<p className='text-sm font-medium'>Operations Lead</p>
									<div className='flex gap-1'>
										{[...Array(4)].map((_, i) => (
											<div key={i} className='w-3 h-3 bg-accent rounded-full' />
										))}
										<div className='w-3 h-3 border border-border rounded-full' />
									</div>
								</div>
							</div>
						</div> */}
					</div>
				</div>
				
				{/* Mobile/Tablet Layout */}
				<div className='lg:hidden space-y-8'>
					{/* Main Heading */}
					<motion.h1 className='text-3xl sm:text-4xl font-bold text-foreground leading-tight text-center'
						variants={SlideRight(0.2)} 
						initial="hidden"
						animate="visible"
					>
						Reimagine HR with <br />
						<span className='block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>Intelligent Automation</span>
					</motion.h1>
					
					{/* Description */}
					<motion.p className='text-base text-muted-foreground text-center max-w-md mx-auto leading-relaxed'
						variants={SlideRight(0.4)} 
						initial="hidden"
						animate="visible"
					>
						Transform your people operations with our interconnected platform. Automate workflows, enhance experiences, and unlock insights that drive growth.
					</motion.p>
					
					{/* CTA Buttons */}
					<motion.div 
						variants={SlideRight(0.6)} 
						className='flex flex-col sm:flex-row gap-4 justify-center'
						initial="hidden"
						animate="visible"
					>
						<motion.button className='nav-cta flex items-center justify-center gap-2'>
							<Rocket className='w-5 h-5' />
							Get started
						</motion.button>
					</motion.div>
					
					{/* <TabGroup selectedIndex={selectedTab} onChange={setSelectedTab}>
						<TabList className="flex gap-2 flex-wrap justify-center">
							<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
								<Home className='w-4 h-4' />
								Home
							</Tab>
							<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
								<Users className='w-4 h-4' />
								People
							</Tab>
							<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
								<Settings className='w-4 h-4' />
								Automation
							</Tab>
							<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
								<BarChart3 className='w-4 h-4' />
								Analytics
							</Tab>
							<Tab className="data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[hover]:bg-accent data-[hover]:text-accent-foreground bg-card text-card-foreground border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
								<UserCheck className='w-4 h-4' />
								Headcount
							</Tab>
						</TabList>
					</TabGroup> */}
					
					{/* Mobile Image */}
					<div className='relative rounded-2xl overflow-hidden'>
						<motion.div 
							className='aspect-[4/3] bg-secondary rounded-2xl flex items-center justify-center'
							initial={{ opacity: 0, x: 200 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
						>
							<div className='text-foreground text-center'>
								<div className='w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center'>
									<Settings className='w-8 h-8 text-primary-foreground' />
								</div>
								<p className='text-sm text-muted-foreground'>Dashboard Preview</p>
							</div>
						</motion.div>
						{/* <div className='absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-lg text-sm flex items-center gap-1'>
							<Settings className='w-4 h-4' />
							AI insights
						</div> */}
					</div>
				</div>
			</div>
		</section>
	);
};