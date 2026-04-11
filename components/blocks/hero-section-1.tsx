'use client';

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronRight, Leaf, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { cn } from '@/lib/utils'

const transitionVariants = {
  item: {
    hidden: { opacity: 0, filter: 'blur(12px)', y: 12 },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { type: 'spring' as const, bounce: 0.3, duration: 1.5 },
    },
  },
}

export function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-hidden">
        <div aria-hidden className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block">
          <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(220,80%,60%,.10)_0,hsla(220,80%,40%,.03)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,80%,50%,.07)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
        </div>

        <section>
          <div className="relative pt-24 md:pt-36">

            {/* ─────────────────────────────────────────────────────────
                HERO BACKGROUND IMAGE
                To use your own photo:
                  1. Put image in /public folder (e.g. public/hero.jpg)
                  2. Change src below to: src="/hero.jpg"
            ───────────────────────────────────────────────────────── */}
            <AnimatedGroup
              variants={{
                container: { visible: { transition: { delayChildren: 0.2 } } },
                item: {
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, bounce: 0.3, duration: 2 } },
                },
              }}
              className="absolute inset-0 -z-20"
            >
              {/* ↓ SWAP THIS WITH YOUR OWN IMAGE ↓ */}
              <img
                src="bannerimage.jpg"
                alt="Beautiful landscaped lawn by Vetorino's"
                className="absolute inset-0 w-full h-full object-cover object-center"
                width="2000"
                height="1200"
              />
              <div className="absolute inset-0 bg-black/55" />
            </AnimatedGroup>

            
            <div className="mx-auto max-w-7xl px-6">
              <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
                <AnimatedGroup variants={transitionVariants}>

                  <Link
                    href="#services"
                    className="group mx-auto flex w-fit items-center gap-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm p-1 pl-4 shadow-md shadow-black/20 transition-all duration-300 hover:bg-white/15 hover:border-white/30"
                  >
                    <span className="text-white text-sm font-medium">Now Booking for the 2026 Season</span>
                    <span className="block h-4 w-0.5 bg-white/30"></span>
                    <div className="bg-red-600 group-hover:bg-red-500 size-6 overflow-hidden rounded-full duration-500">
                      <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                        <span className="flex size-6"><ArrowRight className="m-auto size-3 text-white" /></span>
                        <span className="flex size-6"><ArrowRight className="m-auto size-3 text-white" /></span>
                      </div>
                    </div>
                  </Link>

                  <h1 className="mt-8 max-w-4xl mx-auto text-balance text-6xl font-bold text-white md:text-7xl lg:mt-16 xl:text-[5.25rem] drop-shadow-lg">
                    Cape Cod&apos;s Premier Landscaping &amp; Irrigation
                  </h1>

                  <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-white/85">
                    80 KIDS HILL ROAD, BARNSTABLE MA, 02630
                  </p>
                </AnimatedGroup>

                <AnimatedGroup
                  variants={{
                    container: { visible: { transition: { staggerChildren: 0.05, delayChildren: 0.75 } } },
                    ...transitionVariants,
                  }}
                  className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
                >
                  <div key={1} className="bg-red-600/20 rounded-[14px] border border-red-500/40 p-0.5">
                    <Button asChild size="lg" className="rounded-xl px-5 text-base bg-red-600 hover:bg-red-700 text-white border-0">
                      <Link href="#contact"><span className="text-nowrap">HELP WANTED</span></Link>
                    </Button>
                  </div>
                  <Button key={2} asChild size="lg" variant="ghost" className="h-10.5 rounded-xl px-5 text-white hover:bg-white/15 hover:text-white border border-white/20">
                    <Link href="#services"><span className="text-nowrap">View Our Services</span></Link>
                  </Button>
                </AnimatedGroup>
              </div>
            </div>

            <AnimatedGroup
              variants={{
                container: { visible: { transition: { staggerChildren: 0.05, delayChildren: 0.75 } } },
                ...transitionVariants,
              }}
            >
              <div className="relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                <div className="ring-white/10 bg-background/80 backdrop-blur-sm relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10 p-4 shadow-lg shadow-black/40 ring-1">
                  {/* Replace this with a photo of your actual work */}
                  <img
                    className="aspect-[15/8] relative rounded-2xl w-full object-cover"
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=2700&q=75"
                    alt="Vetorino's completed landscape project"
                    width="2700"
                    height="1440"
                  />
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>

        <section id="services" className="bg-background pb-16 pt-16 md:pb-32">
          <div className="group relative m-auto max-w-5xl px-6">
            <div className="absolute inset-0 z-10 flex scale-95 items-center justify-center opacity-0 duration-500 group-hover:scale-100 group-hover:opacity-100">
              <Link href="#services" className="block text-sm duration-150 hover:opacity-75 text-blue-600 font-semibold">
                <span>Explore All Services</span>
                <ChevronRight className="ml-1 inline-block size-3" />
              </Link>
            </div>
            <div className="group-hover:blur-sm mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-6 transition-all duration-500 group-hover:opacity-50 sm:grid-cols-4">
              {[
                { icon: '🌿', label: 'Lawn Maintenance' },
                { icon: '🪨', label: 'Patios & Walkways' },
                { icon: '💧', label: 'Irrigation Systems' },
                { icon: '🌳', label: 'Tree & Shrub Care' },
                { icon: '🏗️', label: 'Landscape Construction' },
                { icon: '🌱', label: 'Hydroseeding' },
                { icon: '❄️', label: 'Snow Plowing' },
                { icon: '🧱', label: 'Retaining Walls' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-5 text-center hover:border-red-500/40 hover:bg-red-50/5 transition-colors duration-200">
                  <span className="text-2xl">{s.icon}</span>
                  <span className="text-sm font-medium text-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

const menuItems = [
  { name: 'Tree Services',  href: '/tree-services' },
  { name: 'Maintenance',    href: '#maintenance' },
  { name: 'Construction',   href: '#construction' },
  { name: 'Site Work',      href: '#site-work' },
  { name: 'Contact Us',     href: '#contact' },
]

const HeroHeader = () => {
  const [menuState, setMenuState] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header>
      <nav data-state={menuState ? 'active' : undefined} className="fixed z-20 w-full px-2 group">
        <div className={cn('mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12', isScrolled && 'bg-black/30 backdrop-blur-lg max-w-4xl rounded-2xl border border-white/10 lg:px-5')}>
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">

            <div className="flex w-full justify-between lg:w-auto">
              <Link href="/" aria-label="Vetorino's home" className="flex items-center gap-2">
                <Logo isScrolled={isScrolled} />
              </Link>
              <button onClick={() => setMenuState(!menuState)} aria-label={menuState ? 'Close Menu' : 'Open Menu'} className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                <Menu className="group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200 text-white" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 text-white" />
              </button>
            </div>

            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link href={item.href} className="text-white/80 hover:text-white block duration-150 font-medium">{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="text-muted-foreground hover:text-foreground block duration-150">{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Button asChild variant="outline" size="sm" className={cn('border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white', isScrolled && 'lg:hidden')}>
                  <Link href="tel:5083629148"><span>(508) 362-9148</span></Link>
                </Button>
                <Button asChild size="sm" className={cn('bg-red-600 hover:bg-red-700 text-white border-0', isScrolled && 'lg:hidden')}>
                  <Link href="#contact"><span>HELP WANTED</span></Link>
                </Button>
                <Button asChild size="sm" className={cn('bg-red-600 hover:bg-red-700 text-white border-0', isScrolled ? 'lg:inline-flex' : 'hidden')}>
                  <Link href="#contact"><span>HELP PANTED</span></Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </nav>
    </header>
  )
}

// 1. Update the Logo props type
const Logo = ({ className, isScrolled }: { className?: string; isScrolled?: boolean }) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex size-8 items-center justify-center rounded-lg bg-red-600">
        <Leaf className="size-4 text-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-sm font-bold text-white tracking-wide">VETORINO&apos;S</span>
        <span
          className={cn(
            'text-[10px] text-blue-400 font-medium tracking-widest uppercase transition-all duration-300 overflow-hidden',
            isScrolled ? 'opacity-0 max-h-0' : 'opacity-100 max-h-6'
          )}
        >
          Landscaping &amp; Irrigation
        </span>
      </div>
    </div>
  )
}