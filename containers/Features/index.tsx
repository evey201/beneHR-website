"use client"
import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from "motion/react"
import {
    Home,
    Users,
    Settings,
    BarChart3,
    UserCheck,
    Zap,
    Target,
    TrendingUp,
    ChevronLeft,
    ChevronRight,
    Clock,
    Shield,
    Brain,
    Workflow,
    ClipboardClock,
    HandCoins,
    Calendar
} from 'lucide-react'

const featureData = [
    {
        id: 'employee',
        title: 'Employee Management',
        description: 'From onboarding to offboarding, BeneHR makes it simple to manage employees with full profiles and an interactive org chart.',
        icon: Users,
        content: {
            title: 'Employee Management',
            subtitle: '',
            features: [
                'Employee profiles & records',
                'Performance tracking',
                'Leave management',
                'Team collaboration tools'
            ]
        }
    },
    {
        id: 'time',
        title: 'Time & Attendance',
        description: 'No more manual tracking! BeneHR automates attendance with biometric integration, smart leave balance updates, and easy shift edits, saving you time and effort.',
        icon: ClipboardClock,
        content: {
            title: 'Time & Attendance',
            subtitle: '',
            features: [
                // 'Employee profiles & records',
                // 'Performance tracking',
                // 'Leave management',
                // 'Team collaboration tools'
            ]
        }
    },
    {
        id: 'requests',
        title: 'Requests & Workflows',
        description: 'Simplify every process! Create custom requests, set smart approval chains, and keep everything tracked with clear logs.',
        icon: Workflow,
        content: {
            title: 'Requests & Workflows',
            subtitle: '',
            features: [
                // 'Automated approvals',
                // 'Smart notifications',
                // 'Workflow templates',
                // 'Process optimization'
            ]
        }
    },
    {
        id: 'payroll',
        title: 'Payroll Integration',
        description: 'Seamless payroll made easy! Sync with DATEV, manage salary data, and track sick leaves. All in one place.',
        icon: HandCoins,
        content: {
            title: 'Payroll Integration',
            subtitle: '',
            features: [
                'Sync with DATEV',
                'Manage salary data',
                'Track sick leaves',
            ]
        }
    },
    {
        id: 'performance',
        title: 'Performance & KPIs',
        description: 'Track goals with ease! Monitor KPIs, get manager feedback, and keep teams growing.',
        icon: BarChart3,
        content: {
            title: 'Performance & KPIs',
            subtitle: '',
            features: [
                'Track goals',
                'Monitor KPIs',
                'Get manager feedback',
                'Keep teams growing'
            ]
        }
    },
    {
        id: 'scheduling',
        title: 'Scheduling',
        description: 'BeneHR keeps shifts organized — create groups, get alerts, and ensure fair rest times, all in one place!',
        icon: Calendar,
        content: {
            title: 'Scheduling',
            subtitle: '',
            features: [
                // 'Regulatory monitoring',
                // 'Automated alerts',
                // 'Document management',
                // 'Audit preparation'
            ]
        }
    },
    {
        id: 'reports',
        title: 'Reports & Insights',
        description: 'BeneHR turns data into insights; with clear graphs, charts, and easy exports.',
        icon: Brain,
        content: {
            title: 'Reports & Insights',
            subtitle: '',
            features: [
                'Clear graphs, charts, and easy exports',
                // 'Employee sentiment analysis',
                // 'Retention risk scoring'
            ]
        }
    },
    {
        id: 'preferences',
        title: 'Custom Preferences',
        description: 'BeneHR doesn\'t stop at basics, it adapts to you with custom roles, smart notifications, and flexible company structure.',
        icon: Settings,
        content: {
            title: 'Custom Preferences',
            subtitle: '',
            features: [
                'Custom roles',
                'Smart notifications',
                'Flexible company structure'
            ]
        }
    }
]

export const Features = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)
    const [direction, setDirection] = useState(0)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)

    // Auto-play functionality
    useEffect(() => {
        if (isAutoPlaying) {
            intervalRef.current = setInterval(() => {
                setDirection(1)
                setCurrentIndex((prevIndex) => (prevIndex + 1) % featureData.length)
            }, 5000) // Change every 5 seconds
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [isAutoPlaying])

    const goToNext = () => {
        setDirection(1)
        setCurrentIndex((prevIndex) => (prevIndex + 1) % featureData.length)
        setIsAutoPlaying(false) // Stop auto-play when user interacts
    }

    const goToPrevious = () => {
        setDirection(-1)
        setCurrentIndex((prevIndex) => (prevIndex - 1 + featureData.length) % featureData.length)
        setIsAutoPlaying(false) // Stop auto-play when user interacts
    }

    const goToSlide = (index: number) => {
        setDirection(index > currentIndex ? 1 : -1)
        setCurrentIndex(index)
        setIsAutoPlaying(false) // Stop auto-play when user interacts
    }

    const currentFeature = featureData[currentIndex]
    const IconComponent = currentFeature.icon

    // Animation variants
    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    }

    const slideTransition = {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
    }

    return (
        <section id='features' className='py-16 px-4 sm:px-6 lg:px-8 bg-background'>
            <div className='max-w-7xl mx-auto px-8 lg:px-16'>
                <div className='text-center mb-12'>
                    <h2 className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
                        Welcome to the All-in-One HR Solution in Europe
                    </h2>
                    <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
                        Handling All Your HR Tasks From A to Z
                    </p>
                </div>

                {/* Feature Navigation Tabs */}
                <div className='md:flex flex-wrap justify-center gap-2 mb-8 hidden'>
                    {featureData.map((feature, index) => {
                        const IconComponent = feature.icon
                        return (
                            <button
                                key={feature.id}
                                onClick={() => goToSlide(index)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-300 ${index === currentIndex
                                        ? 'bg-primary text-primary-foreground shadow-lg'
                                        : 'bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground'
                                    }`}
                            >
                                {/* <IconComponent className='w-4 h-4' /> */}
                                {feature.title}
                            </button>
                        )
                    })}
                </div>

                {/* Progress Indicators */}
                {/* <div className='flex justify-center my-8 gap-2'>
                    {featureData.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-primary scale-125'
                                    : 'bg-muted hover:bg-accent'
                                }`}
                            aria-label={`Go to feature ${index + 1}`}
                        />
                    ))}
                </div> */}

                {/* Main Content Area */}
                <div className='relative'>
                    {/* Navigation Arrows - Outside content area */}
                    <button
                        onClick={goToPrevious}
                        className='absolute -left-12 lg:-left-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 lg:w-12 lg:h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-lg'
                        aria-label="Previous feature"
                    >
                        <ChevronLeft className='w-5 h-5 lg:w-6 lg:h-6' />
                    </button>

                    <button
                        onClick={goToNext}
                        className='absolute -right-12 lg:-right-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 lg:w-12 lg:h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-lg'
                        aria-label="Next feature"
                    >
                        <ChevronRight className='w-5 h-5 lg:w-6 lg:h-6' />
                    </button>

                                        {/* mobile Progress Indicators */}
                        <div className='justify-center my-8 gap-2 flex md:hidden'>
                        {featureData.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? 'bg-primary scale-125'
                                        : 'bg-muted hover:bg-accent'
                                    }`}
                                aria-label={`Go to feature ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Content Container */}
                    <div className='relative overflow-hidden'>
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={slideTransition}
                                className='grid lg:grid-cols-2 gap-12 items-center'
                            >
                                {/* Content */}
                                <div className='space-y-6'>
                                    <div className='flex items-center gap-3'>
                                        <motion.div
                                            className='w-12 h-12 bg-primary rounded-lg flex items-center justify-center'
                                            initial={{ scale: 0.8, rotate: -10 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                        >
                                            <IconComponent className='w-6 h-6 text-primary-foreground' />
                                        </motion.div>
                                        <div>
                                            <motion.h3
                                                className='text-2xl font-bold text-foreground'
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                            >
                                                {currentFeature.content.title}
                                            </motion.h3>
                                            <motion.p
                                                className='text-muted-foreground'
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                {currentFeature.content.subtitle}
                                            </motion.p>
                                        </div>
                                    </div>

                                    <motion.p
                                        className='text-lg text-muted-foreground leading-relaxed'
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        {currentFeature.description}
                                    </motion.p>

                                    <motion.ul
                                        className='space-y-3'
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                    >
                                        {currentFeature?.content.features?.map((item, index) => (
                                            <motion.li
                                                key={index}
                                                className='flex items-center gap-3'
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.7 + index * 0.1 }}
                                            >
                                                <div className='w-2 h-2 bg-accent rounded-full'></div>
                                                <span className='text-foreground'>{item}</span>
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </div>

                                {/* Visual */}
                                <motion.div
                                    className='relative p-8'
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                                >
                                    <div className='aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center border border-border relative'>
                                        <div className='text-center'>
                                            <motion.div
                                                className='w-20 h-20 bg-primary rounded-2xl mx-auto mb-4 flex items-center justify-center'
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                                            >
                                                <IconComponent className='w-10 h-10 text-primary-foreground' />
                                            </motion.div>
                                            <h4 className='text-xl font-semibold text-foreground mb-2'>{currentFeature.title}</h4>
                                            <p className='text-muted-foreground text-sm max-w-xs'>
                                                Interactive preview of {currentFeature.title.toLowerCase()} features
                                            </p>
                                        </div>

                                        {/* Floating elements - positioned within the padded container */}
                                        <motion.div
                                            className='absolute -top-4 -right-4 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg'
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                                        >
                                            <Target className='w-5 h-5 text-accent-foreground' />
                                        </motion.div>
                                        <motion.div
                                            className='absolute -bottom-4 -left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg'
                                            initial={{ scale: 0, rotate: 180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ delay: 1, type: "spring", stiffness: 200 }}
                                        >
                                            <TrendingUp className='w-4 h-4 text-primary-foreground' />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Progress Indicators */}
                    <div className='justify-center mt-8 gap-2 hidden md:flex'>
                        {featureData.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? 'bg-primary scale-125'
                                        : 'bg-muted hover:bg-accent'
                                    }`}
                                aria-label={`Go to feature ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Auto-play Toggle */}
                    <div className='flex justify-center mt-8'>
                        <button
                            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-300 ${isAutoPlaying
                                ? 'bg-primary text-primary-foreground cursor-pointer'
                                : 'bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground'
                                }`}
                        >
                            {/* <Clock className='w-4 h-4' /> */}
                            {/* {isAutoPlaying ? 'Auto-play On' : 'Auto-play Off'} */}
                            Book your demo
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}