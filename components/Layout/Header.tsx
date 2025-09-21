"use client"
import React, { useState, Fragment, useEffect } from 'react'
import { Menu, Transition } from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logo from '@/public/logo.png';
import { LanguagesIcon, UserIcon } from 'lucide-react';
import { ModeToggle } from '@/components/ButtonType/ThemeToggle';

export const Header = () => {

	const [isOpen, setIsOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [currentLanguage, setCurrentLanguage] = useState('EN');
	const pathname = usePathname();

	useEffect(() => {
		const handleScroll = () => {
			const scrollTop = window.scrollY;
			setIsScrolled(scrollTop > 0);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
			<header className={`fixed z-50 top-0 w-full bg-background transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-sm border-b  border-navBorder' : ''}`}>
			<div className='max-w-screen xl:max-w-screen-xl mx-auto px-4 md:px-12 lg:px-0 py-4'>
				<nav className='flex items-center justify-between'>
					<div className='w-auto  flex items-center '>
						<Link href='/' passHref>
							<Image src={logo} alt='BeneHr logo' width={60} height={60} />
						</Link>
					</div>
					<div className='block lg:hidden'>
						<button
							onClick={() => setIsOpen(!isOpen)}
							type='button'
							className='bg-card border-2 border-border inline-flex items-center justify-center p-2 rounded-md text-card-foreground hover:text-card-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-ring'
							aria-controls='mobile-menu'
							aria-expanded='false'
						>
							<span className='sr-only'>Open main menu</span>
							{!isOpen ? (
								<svg
									className='block h-6 w-6'
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									aria-hidden='true'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth='2'
										d='M4 6h16M4 12h16M4 18h16'
									/>
								</svg>
							) : (
								<svg
									className='block h-6 w-6'
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									aria-hidden='true'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth='2'
										d='M6 18L18 6M6 6l12 12'
									/>
								</svg>
							)}
						</button>
					</div>
					<div
						className='custom-navbg hidden lg:text-center lg:inline'
						id='menu'
					>
						<Link href='/#' passHref>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer capitalize relative group'>
								Home
								<span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
							</span>
						</Link>
						<Link href='/#features' passHref>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer capitalize relative group'>
								features
								<span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
							</span>
						</Link>
						<Link href='/#sales' passHref>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer capitalize relative group'>
								sales
								<span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
							</span>
						</Link>
						<Link href='/#whyBeneHr' passHref>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer relative group'>
								Why BeneHr
								<span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
							</span>
						</Link>
						<span className='text-border mx-2'>|</span>
						<Link href='/pricing'>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer relative group'>
								Pricing
								<span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${pathname === '/pricing' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
							</span>
						</Link>
						<Link href='/blog'>
							<span className='block lg:inline-block mx-4 lg:mt-0 text-foreground hover:text-primary cursor-pointer relative group'>
								Blog
								<span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${pathname.startsWith('/blog') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
							</span>
						</Link>
					</div>
					<div className='items-center hidden md:order-3  lg:text-right lg:flex lg:gap-x-4'>
						<div>
							<ModeToggle />
						</div>

						{/* <div className='h-8 border' /> */}
						
						{/* Language Dropdown */}
						<div className='relative'>
							<Menu as='span'>
								<Menu.Button className='flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md transition-colors'>
									<LanguagesIcon className='h-4 w-4' />
									<span>{currentLanguage}</span>
									<svg
										width='8'
										height='7'
										viewBox='0 0 8 7'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
										className='ml-1'
									>
										<path
											d='M3.246 6.42373C3.20733 6.38605 3.042 6.24374 2.906 6.11119C2.05067 5.33405 0.650667 3.30673 0.223333 2.24564C0.154667 2.0845 0.00933333 1.67708 0 1.45941C0 1.25083 0.048 1.052 0.145333 0.862259C0.281333 0.625739 0.495333 0.436003 0.748 0.332038C0.923333 0.265111 1.448 0.161146 1.45733 0.161146C2.03133 0.0571807 2.964 0 3.99467 0C4.97667 0 5.87133 0.0571807 6.454 0.142302C6.46333 0.152049 7.11533 0.256014 7.33867 0.369725C7.74667 0.578305 8 0.985717 8 1.42172V1.45941C7.99 1.74336 7.73667 2.34051 7.72733 2.34051C7.29933 3.34442 5.968 5.32495 5.08333 6.12093C5.08333 6.12093 4.856 6.34511 4.714 6.44258C4.51 6.59463 4.25733 6.67 4.00467 6.67C3.72267 6.67 3.46 6.58488 3.246 6.42373Z'
											fill='currentColor'
										/>
									</svg>
								</Menu.Button>
								<Transition
									as={Fragment}
									enter='transition ease-out duration-100'
									enterFrom='transform opacity-0 scale-95'
									enterTo='transform opacity-100 scale-100'
									leave='transition ease-in duration-75'
									leaveFrom='transform opacity-100 scale-100'
									leaveTo='transform opacity-0 scale-95'
								>
									<Menu.Items className='absolute right-0 z-40 mt-2 w-32 origin-top-right bg-popover border border-border rounded-md shadow-lg outline-none'>
										<div className='py-1'>
											<Menu.Item>
												{({ active }) => (
													<button
														onClick={() => setCurrentLanguage('EN')}
														className={`${
															active ? 'bg-muted text-foreground' : 'text-foreground'
														} flex w-full items-center px-4 py-2 text-sm transition-colors`}
													>
														🇺🇸 English
													</button>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<button
														onClick={() => setCurrentLanguage('DE')}
														className={`${
															active ? 'bg-muted text-foreground' : 'text-foreground'
														} flex w-full items-center px-4 py-2 text-sm transition-colors`}
													>
														🇩🇪 Deutsch
													</button>
												)}
											</Menu.Item>
										</div>
									</Menu.Items>
								</Transition>
							</Menu>
						</div>

						<div className='h-8 border' />
						<Link
							rel='noreferrer'
							target='_blank'
							href='/#login'
							passHref
						>
							<span className='flex items-center lg:mt-0  hover:text-primary cursor-pointer'>

								<UserIcon />
								<p className=''>
									Login
								</p>
							</span>
						</Link>

						<Link
							rel='noreferrer'
							target='_blank'
							href='/#request-a-demo'
							passHref
							role='button'
						>
							<span className='nav-cta'>
								Get started
							</span>
						</Link>
					</div>
				</nav>
			</div>
			{isOpen && (
				<div className='lg:hidden shadow-md w-full bg-background border-t border-border' id='mobile-menu'>
					<div className='px-2 -mt-2 pb-3 space-y-1 text-right sm:px-3'>
						<Link href='/#features' passHref>
							<span 
								onClick={() => setTimeout(() => setIsOpen(false), 150)}
								className='cursor-pointer block text-lg p-3 font-semibold rounded-md lg:inline-block mt-4 lg:mt-0 text-foreground hover:text-primary hover:bg-muted relative group'
							>
								Features
							</span>
						</Link>
						<Link href='/#whyBeneHr' passHref>
							<span 
								onClick={() => setTimeout(() => setIsOpen(false), 150)}
								className='cursor-pointer block text-lg p-3 font-semibold rounded-md lg:inline-block mt-4 lg:mt-0 text-foreground hover:text-primary hover:bg-muted relative group'
							>
								Why BeneHr
							</span>
						</Link>
						<Link href='/pricing'>
							<span 
								onClick={() => setTimeout(() => setIsOpen(false), 150)}
								className='cursor-pointer block text-lg p-3 font-semibold rounded-md lg:inline-block mt-4 lg:mt-0 text-foreground hover:text-primary hover:bg-muted relative group'
							>
								Pricing
							</span>
						</Link>
						<Link href='/blog'>
							<span 
								onClick={() => setTimeout(() => setIsOpen(false), 150)}
								className='cursor-pointer block text-lg p-3 font-semibold rounded-md lg:inline-block mt-4 lg:mt-0 text-foreground hover:text-primary hover:bg-muted relative group'
							>
								Blog
							</span>
						</Link>

						<div className='flex items-center justify-end gap-4 p-3'>
							<ModeToggle />
							<div className='h-6 border border-border'></div>
							
							{/* Mobile Language Dropdown */}
							<div className='relative'>
								<Menu as='span'>
									<Menu.Button className='flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md transition-colors'>
										<LanguagesIcon className='h-4 w-4' />
										<span>{currentLanguage}</span>
										<svg
											width='8'
											height='7'
											viewBox='0 0 8 7'
											fill='none'
											xmlns='http://www.w3.org/2000/svg'
											className='ml-1'
										>
											<path
												d='M3.246 6.42373C3.20733 6.38605 3.042 6.24374 2.906 6.11119C2.05067 5.33405 0.650667 3.30673 0.223333 2.24564C0.154667 2.0845 0.00933333 1.67708 0 1.45941C0 1.25083 0.048 1.052 0.145333 0.862259C0.281333 0.625739 0.495333 0.436003 0.748 0.332038C0.923333 0.265111 1.448 0.161146 1.45733 0.161146C2.03133 0.0571807 2.964 0 3.99467 0C4.97667 0 5.87133 0.0571807 6.454 0.142302C6.46333 0.152049 7.11533 0.256014 7.33867 0.369725C7.74667 0.578305 8 0.985717 8 1.42172V1.45941C7.99 1.74336 7.73667 2.34051 7.72733 2.34051C7.29933 3.34442 5.968 5.32495 5.08333 6.12093C5.08333 6.12093 4.856 6.34511 4.714 6.44258C4.51 6.59463 4.25733 6.67 4.00467 6.67C3.72267 6.67 3.46 6.58488 3.246 6.42373Z'
												fill='currentColor'
											/>
										</svg>
									</Menu.Button>
									<Transition
										as={Fragment}
										enter='transition ease-out duration-100'
										enterFrom='transform opacity-0 scale-95'
										enterTo='transform opacity-100 scale-100'
										leave='transition ease-in duration-75'
										leaveFrom='transform opacity-100 scale-100'
										leaveTo='transform opacity-0 scale-95'
									>
										<Menu.Items className='absolute right-0 z-40 mt-2 w-32 origin-top-right bg-popover border border-border rounded-md shadow-lg outline-none'>
											<div className='py-1'>
												<Menu.Item>
													{({ active }) => (
														<button
															onClick={() => setCurrentLanguage('EN')}
															className={`${
																active ? 'bg-muted text-foreground' : 'text-foreground'
															} flex w-full items-center px-4 py-2 text-sm transition-colors`}
														>
															🇺🇸 English
														</button>
													)}
												</Menu.Item>
												<Menu.Item>
													{({ active }) => (
														<button
															onClick={() => setCurrentLanguage('DE')}
															className={`${
																active ? 'bg-muted text-foreground' : 'text-foreground'
															} flex w-full items-center px-4 py-2 text-sm transition-colors`}
														>
															🇩🇪 Deutsch
														</button>
													)}
												</Menu.Item>
											</div>
										</Menu.Items>
									</Transition>
								</Menu>
							</div>
							
							<div className='h-6 border border-border'></div>
							<Link href='/#login' passHref>
								<span 
									onClick={() => setTimeout(() => setIsOpen(false), 150)}
									className='flex items-center gap-2 text-foreground hover:text-primary cursor-pointer'
								>
									<UserIcon className='h-5 w-5' />
									Login
								</span>
							</Link>
							<div className='h-6 border border-border'></div>
							<Link href='/#request-a-demo' passHref>
								<span 
									onClick={() => setTimeout(() => setIsOpen(false), 150)}
									className='nav-cta block text-center'
								>
									Get started
								</span>
							</Link>
						</div>

					</div>
				</div>
			)}
		</header>
	)
}


