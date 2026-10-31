import logo from '@/assets/images/Aadhan footer.svg'
import { Heart, Mail, MapPin, Phone } from 'lucide-react'
import './Footer.css'

const quickLinks = ['Home', 'About', 'Menu', 'Services', 'Contact']
const services = ['Wedding Catering', 'Corporate Events', 'Birthday Parties', 'House Warming', 'Outdoor Events', 'Traditional Feasts']
const CURRENT_YEAR = new Date().getFullYear()
const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.704 0-1.503.187-1.948.601-.587.545-.72 1.332-.72 2.502v.877h4.814l-.462 3.667h-4.352v7.98H9.101z' },
  { label: 'Instagram', href: 'https://www.instagram.com/', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.79-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { label: 'YouTube', href: 'https://www.youtube.com/', path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
  { label: 'WhatsApp', href: 'https://wa.me/919344667423', path: 'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z' },
]

export function Footer() {
  return <footer className='site-footer'>
    <div className='site-footer__main'>
      <div className='site-footer__brand'><a href='/' className='site-footer__logo' aria-label='Aadhan Caterers home'><img src={logo} alt='Aadhan Caterers' /></a><p>Crafting Grand South Indian Feasts</p></div>
      <div className='site-footer__column'><h3>Quick Links</h3><nav aria-label='Footer navigation'>{quickLinks.map(link => <a key={link} href={`/${link === 'Home' ? '' : link.toLowerCase()}`}>{link}</a>)}</nav></div>
      <div className='site-footer__column'><h3>Our Services</h3><nav aria-label='Catering services'>{services.map(service => <a key={service} href='/services'>{service}</a>)}</nav></div>
      <div className='site-footer__column site-footer__contact'>
        <h3>Contact Us</h3>
        <a href='tel:+919344667423'><Phone /> +91 93446 67423</a>
        <a href='mailto:info@aadhancaterers.in'><Mail /> info@aadhancaterers.in</a>
        <span><MapPin /> Dr Rajendra Prasad Rd, Varuthiangara Palayam, Seth Narang Das Layout, Tatabad, Coimbatore, Tamil Nadu 641012</span>
      </div>
      <div className='site-footer__follow'><h3>Follow Us</h3><div className='site-footer__socials'>{socialLinks.map(social => <a key={social.label} href={social.href} target='_blank' rel='noreferrer' aria-label={social.label}><svg viewBox='0 0 24 24' aria-hidden='true'><path d={social.path} /></svg></a>)}</div><p>Good Food<br />Happy People <Heart aria-hidden='true' /></p></div>
    </div>
    <div className='site-footer__bottom'>
      <span>© {CURRENT_YEAR} Aadhan Caterers. All rights reserved.</span>
      <nav aria-label='Legal links'><a href='/faq'>FAQ</a><a href='/terms'>Terms &amp; Conditions</a><a href='/privacy-policy'>Privacy Policy</a></nav>
      <span className='site-footer__credit'>Crafted and Maintained by <a href='https://ikasleinnovations.com' target='_blank' rel='noopener noreferrer'>Ikasle Business Group</a></span>
      <span>Tradition <i>•</i> Taste <i>•</i> Togetherness</span>
    </div>
  </footer>
}
