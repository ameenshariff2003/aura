import av from "../assests/av/av.png"

export const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1800&q=85',
    tag: 'Wedding & Personal Events',
    title: ['Crafting', 'Moments That', 'Last Forever'],
    sub: 'From fairy-tale weddings to intimate celebrations — every detail, immaculately conceived.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1800&q=85',
    tag: 'Corporate Events & Conferences',
    title: ['Elevating', 'Business Into', 'Experience'],
    sub: 'Global summits, product launches, and leadership retreats executed with precision.',
  },
  {
    id: 3,
    image: "../assests/av/av.png",
    tag: 'Exhibitions & AV Production',
    title: ['Spectacles', 'Built to', 'Inspire'],
    sub: 'World-class exhibitions, LED stages, and audio-visual productions that command attention.',
  },
]

export const stats = [
  { value: '850+', label: 'Events Produced' },
  { value: '98%',  label: 'Client Satisfaction' },
  { value: '32',   label: 'Industry Awards' },
  { value: '12',   label: 'Countries Served' },
]

export const services = [
  {
    num: '01',
    title: 'Wedding & Private Events',
    desc: 'Bespoke celebrations crafted for life\'s most precious moments. From intimate gatherings to grand royal weddings.',
    items: ['Luxury Wedding Planning', 'Destination Weddings', 'Engagement Ceremonies', 'Private Gala Dinners'],
  },
  {
    num: '02',
    title: 'Corporate Events & Conferences',
    desc: 'From boardroom dinners to international summits. Every touchpoint handled with prestige and precision.',
    items: ['Annual Conferences', 'Product Launches', 'Award Ceremonies', 'Investor Summits'],
  },
  {
    num: '03',
    title: 'Exhibitions & Trade Shows',
    desc: 'End-to-end exhibition management — creative booth design, logistics, and on-site production.',
    items: ['Trade Show Management', 'Booth Design & Build', 'Logistics & Registration', 'Post-Show Reports'],
  },
  {
    num: '04',
    title: 'Sound & AV Production',
    desc: 'State-of-the-art audio-visual solutions that transform any venue into a world-class stage.',
    items: ['LED Walls & Projection', 'Sound System Design', 'Stage & Lighting', 'Live Streaming & Broadcast'],
  },
]

export const verticals = [
  {
    id: 'wedding',
    label: 'Wedding & Personal',
    tag: 'Wedding & Personal Events',
    heading: ['Love Stories', 'Told'],
    headingEm: 'Beautifully',
    desc: 'We transform your vision into a breathtaking reality. Every detail — from floral artistry to lighting — is curated to reflect your unique story and create memories that endure.',
    offerings: [
      'Luxury Wedding Planning & Full Coordination',
      'Destination Weddings — India & International',
      'Engagement & Pre-Wedding Ceremonies',
      'Milestone Birthday Celebrations',
      'Anniversary Galas & Private Dinners',
      'Décor Design & Floral Artistry',
    ],
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&q=80',
      'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=500&q=80',
    ],
  },
  {
    id: 'corporate',
    label: 'Corporate & Conferences',
    tag: 'Corporate Events',
    heading: ['Business Events', 'Beyond'],
    headingEm: 'Ordinary',
    desc: 'We elevate corporate occasions into powerful brand experiences. Impeccable logistics. Seamless execution. Lasting impressions that position your brand at the pinnacle.',
    offerings: [
      'Annual General Meetings & Conferences',
      'Product Launches & Brand Activations',
      'Team Building & Leadership Retreats',
      'Gala Dinners & Award Ceremonies',
      'Investor Summits & Roadshows',
      'Hybrid & Virtual Event Production',
    ],
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80',
      'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&q=80',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=500&q=80',
    ],
  },
  {
    id: 'exhibition',
    label: 'Exhibitions & AV',
    tag: 'Exhibitions & AV Services',
    heading: ['Spectacles Built', 'to'],
    headingEm: 'Inspire',
    desc: 'From large-format international trade shows to immersive AV installations, we engineer experiences that command attention, drive footfall, and leave lasting brand impressions.',
    offerings: [
      'Trade Show & Exhibition Management',
      'Custom Booth Design & Fabrication',
      'LED Wall & Projection Mapping',
      'Professional Sound System Design',
      'Stage Design & Lighting Architecture',
      'Live Streaming & Broadcast Production',
    ],
    images: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854b3e1?w=500&q=80',
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&q=80',
    ],
  },
]

export const galleryItems = [
  { id: 1,  cat: 'wedding',    wide: true,  tall: true,  img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80',  title: 'The Mehta Grand Wedding',   sub: 'Wedding' },
  { id: 2,  cat: 'corporate',  wide: false, tall: false, img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',  title: 'TechSummit 2024',            sub: 'Corporate' },
  { id: 3,  cat: 'exhibition', wide: false, tall: false, img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80',  title: 'India Luxury Expo',          sub: 'Exhibition' },
  { id: 4,  cat: 'corporate',  wide: true,  tall: false, img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=80',  title: 'Annual Gala Dinner',         sub: 'Corporate' },
  { id: 5,  cat: 'wedding',    wide: false, tall: false, img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&q=80',  title: 'The Kapoor Celebration',     sub: 'Wedding' },
  { id: 6,  cat: 'av',         wide: false, tall: false, img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80',  title: 'Live Stage Production',      sub: 'AV Production' },
  { id: 7,  cat: 'av',         wide: false, tall: false, img: 'https://images.unsplash.com/photo-1598387993441-a364f854b3e1?w=600&q=80',  title: 'LED Wall Installation',      sub: 'AV Production' },
  { id: 8,  cat: 'exhibition', wide: false, tall: false, img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&q=80',  title: 'Global Trade Show 2024',     sub: 'Exhibition' },
]

export const recentEvents = [
  { tag: 'Wedding',      title: 'The Gupta Celebration',   desc: 'A 3-day royal wedding for 800 guests at a heritage palace in Udaipur.',           img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=500&q=75' },
  { tag: 'Corporate',    title: 'FinTech Summit 2024',      desc: '1,200 global delegates across 3 conference days in Mumbai.',                        img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=75' },
  { tag: 'Exhibition',   title: 'Auto Expo Pavilion',       desc: '12,000 sq ft custom exhibition stand for a leading automobile brand.',             img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=75' },
  { tag: 'Personal',     title: 'Golden Anniversary Gala',  desc: 'An intimate 50th anniversary celebration for 120 guests at The Oberoi.',           img: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=500&q=75' },
  { tag: 'AV Production',title: 'Product Launch Concert',   desc: 'Full LED stage, surround sound & live broadcast for 5,000 attendees.',             img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&q=75' },
  { tag: 'Corporate',    title: 'Leadership Summit Delhi',   desc: 'C-suite retreat with 3 keynotes, workshops, and a private gala dinner.',           img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=500&q=75' },
]

export const testimonials = [
  {
    initials: 'SR', name: 'Sunita Rajput',  role: 'Mother of the Bride · Delhi',
    text: 'Élance transformed our daughter\'s wedding into something from a fairytale. Every element was executed with such grace and precision — we couldn\'t have imagined anything more perfect.',
    stars: 5,
  },
  {
    initials: 'AK', name: 'Arjun Khanna',   role: 'CEO, Meridian Tech · Mumbai',
    text: 'Our annual global conference drew 2,000 delegates from 40 countries. Élance managed every single detail flawlessly — logistics, AV, hospitality. Truly exceptional professionalism.',
    stars: 5,
  },
  {
    initials: 'PM', name: 'Priya Menon',    role: 'Marketing Director, Luxora Group',
    text: 'The exhibition booth they designed for us won Best Stand at SAARC Expo 2024. Their creative team is world-class and the on-site production was absolutely impeccable.',
    stars: 5,
  },
  {
    initials: 'RV', name: 'Rahul Verma',    role: 'VP Operations, IndiCorp · Bangalore',
    text: 'We\'ve worked with Élance across 4 consecutive years for our annual gala. Their attention to detail, creativity, and calm under pressure is unmatched in the industry.',
    stars: 5,
  },
]

export const clients = [
  'The Oberoi Group', 'Tata Consultancy', 'HDFC Bank', 'IndiGo Airlines',
  'Mahindra & Co.', 'Reliance Industries', 'Infosys Ltd', 'Godrej Group',
]

export const navLinks = [
  { label: 'About',       href: '#about'        },
  { label: 'Services',    href: '#services'     },
  { label: 'Events',      href: '#verticals'    },
  { label: 'Portfolio',   href: '#portfolio'    },
  { label: 'Clients',     href: '#testimonials' },
  { label: 'Contact',     href: '#contact'      },
]
