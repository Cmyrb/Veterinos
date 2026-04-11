"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Leaf, Menu, X, Phone, TreePine, Scissors, CircleDot, Sprout, Bug } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// ─── Brand Colors ───────────────────────────────────────────
const RED = "#dc2626"       // red-600
const BLUE = "#4b77de"      // custom brand blue

// ─── Data ───────────────────────────────────────────────────
const menuItems = [
  { name: 'Tree Services',  href: '/tree-services' },
  { name: 'Maintenance',    href: '/#maintenance' },
  { name: 'Construction',   href: '/#construction' },
  { name: 'Site Work',      href: '/#site-work' },
  { name: 'Contact Us',     href: '/#contact' },
]

const treeServices = [
  {
    id: "tree-removal",
    icon: <TreePine className="size-7" />,
    title: "Tree Removal",
    description:
      "Tree removal sometimes becomes necessary due to storm damage, disease, or hazardous conditions. Our trained crew safely removes trees of any size, protecting your property and family throughout the process.",
    image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/1be9a05e722b9549c78eb32142b0bdcb936cb4a9.jpg",
    accent: RED,
  },
  {
    id: "tree-pruning",
    icon: <Scissors className="size-7" />,
    title: "Tree Pruning",
    description:
      "Proper pruning removes broken or diseased limbs, dangerous branches overhanging your home, and gives trees a better shape. Correct pruning improves overall health, appearance, and long-term vitality.",
    image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/c59fda2b7ecf9d5f67fdd973486404274f85e639.jpg",
    accent: BLUE,
  },
  {
    id: "stump-grinding",
    icon: <CircleDot className="size-7" />,
    title: "Stump Grinding & Removal",
    description:
      "Stump grinding is a cost-effective alternative to full excavation — we have both the tools and equipment to provide either service. We'll leave your lawn clean, level, and ready for new planting.",
    image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/59ca117f7c5ad22794cf13e1456e63f981cae517.jpg",
    accent: RED,
  },
  {
    id: "deep-root-feeding",
    icon: <Sprout className="size-7" />,
    title: "Deep Root Feeding",
    description:
      "Our deep root fertilization program injects nutrients directly into the root zone, promoting long-term health, stronger structure, and vigorous growth for your trees and shrubs.",
    image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/ed76d91efa280963e553352a65f6e7cfc96507ef.jpg",
    accent: BLUE,
  },
  {
    id: "tree-spraying",
    icon: <Bug className="size-7" />,
    title: "Tree Spraying & Pest Management",
    description:
      "Targeted pest management helps control damaging insects such as Winter Moth and Mites common on Cape Cod. Early intervention protects your trees before infestations cause lasting damage.",
    image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/581214f9fc56017d59a097e996e8112bade5ef9b.jpg",
    accent: RED,
  },
]

// ─── Logo ────────────────────────────────────────────────────
const Logo = ({ className, isScrolled }: { className?: string; isScrolled?: boolean }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <div className="flex size-8 items-center justify-center rounded-lg bg-red-600">
      <Leaf className="size-4 text-white" />
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-sm font-bold text-white tracking-wide">VETORINO&apos;S</span>
      <span className={cn(
        "text-[10px] font-medium tracking-widest uppercase transition-all duration-300 overflow-hidden",
        "text-[#4b77de]",
        isScrolled ? "opacity-0 max-h-0" : "opacity-100 max-h-6"
      )}>
        Landscaping &amp; Irrigation
      </span>
    </div>
  </div>
)

// ─── Nav ─────────────────────────────────────────────────────
const HeroHeader = () => {
  const [menuState, setMenuState] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header>
      <nav data-state={menuState ? "active" : undefined} className="fixed z-20 w-full px-2 group">
        <div className={cn(
          "mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12",
          isScrolled && "bg-black/30 backdrop-blur-lg max-w-4xl rounded-2xl border border-white/10 lg:px-5"
        )}>
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full justify-between lg:w-auto">
              <Link href="/" aria-label="Vetorinos home" className="flex items-center gap-2">
                <Logo isScrolled={isScrolled} />
              </Link>
              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200 text-white" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 text-white" />
              </button>
            </div>

            {/* Desktop links */}
            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block duration-150 font-medium",
                        item.href === "/tree-services" ? "text-white" : "text-white/80 hover:text-white"
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            

            {/* Mobile menu */}
            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="text-muted-foreground hover:text-foreground block duration-150">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Button asChild variant="outline" size="sm"
                  className={cn("border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white", isScrolled && "lg:hidden")}>
                  <Link href="tel:5083629148"><span>508 362-9148</span></Link>
                </Button>
                <Button asChild size="sm"
                  className={cn("bg-red-600 hover:bg-red-700 text-white border-0", isScrolled ? "lg:inline-flex" : "lg:hidden")}>
                  <Link href="/#contact"><span>HELP WANTED</span></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

// ─── Page ────────────────────────────────────────────────────
export default function TreeServicesPage() {
  return (
    <main className="min-h-screen" style={{ background: "#0f1623" }}>
      <HeroHeader />

      {/* ── HERO ── */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden pb-20 pt-32">
        <img
          src="https://pplx-res.cloudinary.com/image/upload/pplx_search_images/6451a4e6c337a0b49b46e7154eccdd7ae8b8b562.jpg"
          alt="Professional tree service on Cape Cod"
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={1600} height={900}
        />
        <div className="absolute inset-0 bg-black/35" />
        {/* Diagonal red accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${RED}, ${BLUE})` }} />

        <div className="relative mx-auto max-w-7xl px-6 w-full">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5 backdrop-blur-sm">
            <span className="size-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/80">Now Booking 2026</span>
          </div>
          <h1 className="max-w-3xl text-5xl font-bold text-white drop-shadow-lg md:text-6xl lg:text-7xl">
            Tree <span style={{ color: BLUE }}>Services</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">
            Cape Cod&apos;s trusted professionals for tree removal, pruning, stump grinding, and more —
            serving Barnstable and surrounding towns since 1995.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition-colors"
              style={{ background: RED }}>
              Get a Free Estimate <ArrowRight className="size-4" />
            </Link>
            <Link href="tel:5083629148"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors">
              <Phone className="size-4" /> 508-362-9148
            </Link>
          </div>
        </div>
      </section>

      {/* ── INTRO STRIP ── */}
      <section style={{ background: BLUE }} className="py-6">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-semibold text-lg text-center sm:text-left">
            At Vetorino&apos;s, let our trained professionals take your worries away.
          </p>
          <Link href="/#contact"
            className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
            style={{ color: BLUE }}>
            Request a Free Estimate
          </Link>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-white mb-3">What We Offer</h2>
          <div className="h-1 w-16 rounded-full mb-12" style={{ background: `linear-gradient(90deg, ${RED}, ${BLUE})` }} />

          <div className="grid gap-6 md:grid-cols-2">
            {treeServices.map((service, i) => (
              <div key={service.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1"
                style={{ borderColor: `${service.accent}30`, background: "#161f2e" }}>
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[16/9] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Icon badge */}
                  <div className="absolute top-4 left-4 flex size-12 items-center justify-center rounded-xl text-white shadow-lg"
                    style={{ background: service.accent }}>
                    {service.icon}
                  </div>
                </div>
                {/* Content */}
                <div className="flex-1 p-6 md:p-8">
                  <h3 className="mb-3 text-xl font-bold text-white md:text-2xl">{service.title}</h3>
                  <p className="text-white/65 leading-relaxed">{service.description}</p>
                  <div className="mt-5 h-px w-full opacity-20" style={{ background: service.accent }} />
                  <Link href="/#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ color: service.accent }}>
                    Get a Quote <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                {/* Left accent border */}
                <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl" style={{ background: service.accent }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative overflow-hidden py-24">
        {/* Split background */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2" style={{ background: RED }} />
          <div className="w-1/2" style={{ background: BLUE }} />
        </div>
        {/* Diagonal divider */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(105deg, ${RED} 48%, ${BLUE} 52%)`
        }} />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl drop-shadow">
            Ready to Get Started?
          </h2>
          <p className="mb-8 text-lg text-white/85">
            Contact our team today for a free estimate. Licensed, insured, and local to Cape Cod.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="tel:5083629148"
              className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-gray-900 hover:bg-gray-100 transition-colors shadow-lg">
              <Phone className="size-4" /> 508-362-9148
            </Link>
            <Link href="/#contact"
              className="rounded-xl border-2 border-white px-6 py-3 font-bold text-white hover:bg-white/15 transition-colors">
              Send a Message
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}