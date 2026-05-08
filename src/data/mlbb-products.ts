export interface DiamondPackage {
  id: string
  diamonds: number
  bonus: number
  price: number
  originalPrice?: number
  popular?: boolean
  bestValue?: boolean
  badge?: string
}

export interface WeeklyPass {
  id: string
  name: string
  subtitle: string
  diamonds: number
  bonusDiamonds: number
  duration: string
  price: number
  originalPrice?: number
  features: string[]
  color: string
  popular?: boolean
}

export interface Bundle {
  id: string
  name: string
  description: string
  items: string[]
  price: number
  originalPrice: number
  badge: string
}

export const diamondPackages: DiamondPackage[] = [
  { id: 'D001', diamonds: 11, bonus: 0, price: 20 },
  { id: 'D002', diamonds: 22, bonus: 0, price: 40 },
  { id: 'D003', diamonds: 56, bonus: 0, price: 80 },
  { id: 'D004', diamonds: 112, bonus: 0, price: 160 },
  { id: 'D005', diamonds: 172, bonus: 11, price: 240 },
  { id: 'D006', diamonds: 257, bonus: 11, price: 350 },
  { id: 'D007', diamonds: 344, bonus: 22, price: 450 },
  { id: 'D008', diamonds: 514, bonus: 22, price: 650 },
  {
    id: 'D009',
    diamonds: 706,
    bonus: 36,
    price: 900,
    originalPrice: 1050,
    popular: true,
    badge: 'Most Popular',
  },
  {
    id: 'D010',
    diamonds: 1025,
    bonus: 51,
    price: 1300,
    originalPrice: 1550,
    bestValue: true,
    badge: 'Best Value',
  },
  {
    id: 'D011',
    diamonds: 2195,
    bonus: 110,
    price: 2500,
    originalPrice: 3000,
    badge: 'Epic Deal',
  },
  {
    id: 'D012',
    diamonds: 3688,
    bonus: 184,
    price: 4000,
    originalPrice: 5000,
    badge: 'Legendary',
  },
]

export const weeklyPasses: WeeklyPass[] = [
  {
    id: 'WP001',
    name: 'Weekly Diamond Pass',
    subtitle: 'Perfect for casual players',
    diamonds: 100,
    bonusDiamonds: 20,
    duration: '7 Days',
    price: 89,
    originalPrice: 120,
    features: ['100 Diamonds over 7 days', '20 Bonus diamonds', 'Daily login rewards', 'Exclusive frame'],
    color: '#00c8ff',
    popular: false,
  },
  {
    id: 'WP002',
    name: 'Starlight Pass',
    subtitle: 'For dedicated heroes',
    diamonds: 300,
    bonusDiamonds: 60,
    duration: '30 Days',
    price: 280,
    originalPrice: 400,
    features: ['300 Diamonds monthly', '60 Bonus diamonds', 'Exclusive Starlight skin', 'Premium avatar border', 'Starlight points'],
    color: '#a855f7',
    popular: true,
  },
  {
    id: 'WP003',
    name: 'Twilight Pass',
    subtitle: 'Ultimate season experience',
    diamonds: 500,
    bonusDiamonds: 150,
    duration: '30 Days',
    price: 420,
    originalPrice: 650,
    features: ['500 Diamonds monthly', '150 Bonus diamonds', 'Exclusive Twilight skin', 'Animated profile', 'Battle emotes', 'Priority support'],
    color: '#f59e0b',
    popular: false,
  },
]

export const bundles: Bundle[] = [
  {
    id: 'B001',
    name: 'Starter Bundle',
    description: 'Perfect to kick off your MLBB journey',
    items: ['112 Diamonds', 'Weekly Pass (7 days)', 'Hero Trial Cards x5'],
    price: 199,
    originalPrice: 320,
    badge: 'New Player',
  },
  {
    id: 'B002',
    name: 'Hero Bundle',
    description: 'Unlock skins and dominate the battlefield',
    items: ['514 Diamonds', 'Starlight Pass', 'Lucky Chest x10', 'Magic Dust x500'],
    price: 799,
    originalPrice: 1200,
    badge: 'Hot Deal',
  },
  {
    id: 'B003',
    name: 'Legend Bundle',
    description: 'For the true Mobile Legends legends',
    items: ['1025 Diamonds', 'Twilight Pass', 'Collector Chest x5', 'Exclusive Frame', 'Magic Dust x2000'],
    price: 1499,
    originalPrice: 2500,
    badge: 'Limited',
  },
]

export const reviews = [
  {
    id: 1,
    name: 'RaiderX_99',
    avatar: 'R',
    rating: 5,
    text: 'Fastest top-up I\'ve ever used! Diamonds were in my account within 30 seconds. Will definitely use again before ranked season starts.',
    game: 'Mythic Glory',
    date: '2 days ago',
  },
  {
    id: 2,
    name: 'ShadowKnight',
    avatar: 'S',
    rating: 5,
    text: 'Been using Credit Boost for 6 months. Their prices are unbeatable and customer support is amazing. Got my Twilight Pass sorted in minutes.',
    game: 'Mythic',
    date: '5 days ago',
  },
  {
    id: 3,
    name: 'AceViper',
    avatar: 'A',
    rating: 5,
    text: 'Skeptical at first but the delivery was instant and the price was 30% cheaper than the official store. Solid platform, very trustworthy.',
    game: 'Legend II',
    date: '1 week ago',
  },
  {
    id: 4,
    name: 'NightBloom',
    avatar: 'N',
    rating: 4,
    text: 'Great prices on diamond packages. Support team responded in under 2 minutes on WhatsApp. Highly recommend for bulk buyers!',
    game: 'Epic',
    date: '2 weeks ago',
  },
]

export const faqs = [
  {
    q: 'How fast will I receive my diamonds?',
    a: 'Diamonds are delivered instantly after payment confirmation — typically within 30 seconds to 2 minutes. For large orders, it may take up to 5 minutes.',
  },
  {
    q: 'Is this service safe and official?',
    a: 'Yes! We are an authorized reseller. All top-ups are done through official channels using your UID + Server ID. Your account is completely safe.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept UPI, Razorpay (credit/debit cards, net banking), Paytm, PhonePe, and Google Pay. All transactions are secured with SSL encryption.',
  },
  {
    q: 'What if I entered the wrong UID?',
    a: 'If you entered incorrect information, contact our support on WhatsApp within 10 minutes of purchase. We\'ll do our best to redirect the top-up.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Refunds are available only if the top-up was not delivered within 24 hours due to a technical issue on our end. Contact support with your order ID.',
  },
  {
    q: 'Do you offer bulk discounts?',
    a: 'Yes! Orders above ₹2000 get 5% extra discount. Orders above ₹5000 get 10%. Use coupon code BULK10 for instant discount on qualifying orders.',
  },
]
