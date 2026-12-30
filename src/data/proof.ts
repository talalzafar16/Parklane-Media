import type { StaticImageData } from 'next/image'

import apex from '@/assets/partners/apex.png'
import bigbash from '@/assets/partners/bigbash.png'
import fifa from '@/assets/partners/fifa.webp'
import icc from '@/assets/partners/icc.png'
import ilt20 from '@/assets/partners/ilt20.png'
import myco from '@/assets/partners/myco.webp'
import pcb from '@/assets/partners/pcb.png'
import psl from '@/assets/partners/psl.png'
import ptv from '@/assets/partners/ptv.png'
import tamasha from '@/assets/partners/tamasha.png'
import tapmad from '@/assets/partners/tapmad.png'

export type Partner = {
  name: string
  logo: StaticImageData
  // MYCO's and APEX's white lettering needs a dark tile; FIFA's artwork has extra padding to crop.
  dark?: boolean
  crop?: boolean
}

// PTV to Big Bash: artwork supplied by the client (21 Sep 2026). Tapmad, ICC and ILT20: official
// logos from tapmad.com and Wikipedia/Commons, added at the client's request. APEX: wordmark cut out
// of the client's avatar image (20 Oct 2026). Original colours kept.
export const partners: Partner[] = [
  { name: 'PTV', logo: ptv },
  { name: 'TAMASHA', logo: tamasha },
  { name: 'MYCO', logo: myco, dark: true },
  { name: 'PSL', logo: psl },
  { name: 'FIFA', logo: fifa, crop: true },
  { name: 'PCB', logo: pcb },
  { name: 'BIG BASH', logo: bigbash },
  { name: 'TAPMAD', logo: tapmad },
  { name: 'ICC', logo: icc },
  { name: 'ILT20', logo: ilt20 },
  { name: 'APEX', logo: apex, dark: true },
]

export type Testimonial = {
  quote: string
  client: { name: string; company: string }
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Parklane worked as an extension of our team, balancing ambitious ideas with practical, dependable execution.',
    client: { name: 'Aly Rana', company: 'Tapmad' },
  },
  {
    quote: 'Their understanding of sport helped us connect our brand with fans in a way that felt natural and relevant.',
    client: { name: 'Umair Masoom', company: 'MyCo' },
  },
  {
    quote: 'They understood the demands of live broadcasting and approached each stage with preparation and composure.',
    client: { name: 'Zohaib Hussain', company: 'ILT20' },
  },
  {
    quote: 'Our event needed a consistent brand presence. Parklane brought the spaces, sponsorships and content together.',
    client: { name: 'Imran Ahmed Khan', company: 'Apex' },
  },
  {
    quote: 'They helped us see the commercial potential in our property and shape a stronger proposition for partners.',
    client: { name: 'Aaliya Rasheed', company: 'PTV Sports' },
  },
]
