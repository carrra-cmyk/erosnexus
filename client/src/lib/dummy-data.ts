
// ... (existing imports)
import { 
  Users, 
  Hand, 
  Crown, 
  Music, 
  Heart, 
  Zap, 
  Flame, 
  Gem, 
  ShieldCheck, 
  Clock, 
  Star,
  MapPin,
  PartyPopper
} from 'lucide-react';

// ... (existing LOCATIONS, CATEGORIES, PERSONALS_CATEGORIES, MEMBERSHIP_TIERS, UPGRADES)

export const LOCATIONS = [
  { state: "California", capital: "Sacramento", cities: ["Los Angeles", "San Francisco", "San Diego", "San Jose", "Fresno"] },
  { state: "New York", capital: "Albany", cities: ["New York City", "Buffalo", "Rochester", "Yonkers", "Syracuse"] },
  { state: "Florida", capital: "Tallahassee", cities: ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale"] },
  { state: "Texas", capital: "Austin", cities: ["Houston", "Dallas", "San Antonio", "Fort Worth", "El Paso"] },
  { state: "Nevada", capital: "Carson City", cities: ["Las Vegas", "Reno", "Henderson", "North Las Vegas"] },
  { state: "Illinois", capital: "Springfield", cities: ["Chicago", "Aurora", "Naperville", "Joliet"] },
  { state: "Alabama", capital: "Montgomery", cities: ["Birmingham", "Huntsville", "Mobile"] },
  { state: "Alaska", capital: "Juneau", cities: ["Anchorage", "Fairbanks"] },
  { state: "Arizona", capital: "Phoenix", cities: ["Tucson", "Mesa", "Chandler", "Scottsdale"] },
  { state: "Arkansas", capital: "Little Rock", cities: ["Fort Smith", "Fayetteville"] },
  { state: "Colorado", capital: "Denver", cities: ["Colorado Springs", "Aurora", "Fort Collins"] },
  { state: "Connecticut", capital: "Hartford", cities: ["Bridgeport", "New Haven", "Stamford"] },
  { state: "Delaware", capital: "Dover", cities: ["Wilmington", "Newark"] },
  { state: "Georgia", capital: "Atlanta", cities: ["Augusta", "Columbus", "Savannah"] },
  { state: "Hawaii", capital: "Honolulu", cities: ["Hilo", "Kailua"] },
  { state: "Idaho", capital: "Boise", cities: ["Meridian", "Nampa"] },
  { state: "Indiana", capital: "Indianapolis", cities: ["Fort Wayne", "Evansville", "South Bend"] },
  { state: "Iowa", capital: "Des Moines", cities: ["Cedar Rapids", "Davenport"] },
  { state: "Kansas", capital: "Topeka", cities: ["Wichita", "Overland Park"] },
  { state: "Kentucky", capital: "Frankfort", cities: ["Louisville", "Lexington"] },
  { state: "Louisiana", capital: "Baton Rouge", cities: ["New Orleans", "Shreveport", "Lafayette"] },
  { state: "Maine", capital: "Augusta", cities: ["Portland", "Lewiston"] },
  { state: "Maryland", capital: "Annapolis", cities: ["Baltimore", "Columbia"] },
  { state: "Massachusetts", capital: "Boston", cities: ["Worcester", "Springfield", "Cambridge"] },
  { state: "Michigan", capital: "Lansing", cities: ["Detroit", "Grand Rapids", "Warren"] },
  { state: "Minnesota", capital: "Saint Paul", cities: ["Minneapolis", "Rochester"] },
  { state: "Mississippi", capital: "Jackson", cities: ["Gulfport", "Southaven"] },
  { state: "Missouri", capital: "Jefferson City", cities: ["Kansas City", "Saint Louis", "Springfield"] },
  { state: "Montana", capital: "Helena", cities: ["Billings", "Missoula"] },
  { state: "Nebraska", capital: "Lincoln", cities: ["Omaha", "Bellevue"] },
  { state: "New Hampshire", capital: "Concord", cities: ["Manchester", "Nashua"] },
  { state: "New Jersey", capital: "Trenton", cities: ["Newark", "Jersey City", "Paterson"] },
  { state: "New Mexico", capital: "Santa Fe", cities: ["Albuquerque", "Las Cruces"] },
  { state: "North Carolina", capital: "Raleigh", cities: ["Charlotte", "Greensboro", "Durham"] },
  { state: "North Dakota", capital: "Bismarck", cities: ["Fargo", "Grand Forks"] },
  { state: "Ohio", capital: "Columbus", cities: ["Cleveland", "Cincinnati", "Toledo"] },
  { state: "Oklahoma", capital: "Oklahoma City", cities: ["Tulsa", "Norman"] },
  { state: "Oregon", capital: "Salem", cities: ["Portland", "Eugene", "Gresham"] },
  { state: "Pennsylvania", capital: "Harrisburg", cities: ["Philadelphia", "Pittsburgh", "Allentown"] },
  { state: "Rhode Island", capital: "Providence", cities: ["Warwick", "Cranston"] },
  { state: "South Carolina", capital: "Columbia", cities: ["Charleston", "North Charleston"] },
  { state: "South Dakota", capital: "Pierre", cities: ["Sioux Falls", "Rapid City"] },
  { state: "Tennessee", capital: "Nashville", cities: ["Memphis", "Knoxville", "Chattanooga"] },
  { state: "Utah", capital: "Salt Lake City", cities: ["West Valley City", "Provo"] },
  { state: "Vermont", capital: "Montpelier", cities: ["Burlington", "South Burlington"] },
  { state: "Virginia", capital: "Richmond", cities: ["Virginia Beach", "Norfolk", "Chesapeake"] },
  { state: "Washington", capital: "Olympia", cities: ["Seattle", "Spokane", "Tacoma"] },
  { state: "West Virginia", capital: "Charleston", cities: ["Huntington", "Morgantown"] },
  { state: "Wisconsin", capital: "Madison", cities: ["Milwaukee", "Green Bay"] },
  { state: "Wyoming", capital: "Cheyenne", cities: ["Casper", "Laramie"] },
];

export const CATEGORIES = [
  { 
    id: "escorts", 
    name: "Escorts", 
    icon: Users,
    subcategories: ["Female Escorts", "Male Escorts", "Trans Escorts", "Duos"]
  },
  { 
    id: "massage", 
    name: "Massage", 
    icon: Hand,
    subcategories: ["Erotic Massage", "Nuru Massage", "Tantric", "Body Rubs"]
  },
  { 
    id: "bdsm", 
    name: "BDSM", 
    icon: Flame,
    subcategories: ["Dominatrix", "Submissive", "Switch", "Bondage"]
  },
  { 
    id: "dommes", 
    name: "Dommes", 
    icon: Crown,
    subcategories: ["Pro-Domme", "Fetish Wrestling", "Financial Domination"]
  },
  { 
    id: "striptease", 
    name: "Striptease", 
    icon: Music,
    subcategories: ["Private Stripper", "Bachelor Parties", "Exotic Dancers"]
  },
  { 
    id: "companions", 
    name: "Companions", 
    icon: Heart,
    subcategories: ["Dinner Dates", "Travel Companion", "Event Plus One"]
  },
  { 
    id: "fetish", 
    name: "Fetish", 
    icon: Zap,
    subcategories: ["Foot Fetish", "Latex/Leather", "Roleplay", "Crossdressing"]
  },
];

export const PERSONALS_CATEGORIES = [
  { id: "w4m", name: "Women for Men", description: "Women seeking men for romantic connection" },
  { id: "m4w", name: "Men for Women", description: "Men seeking women for romantic connection" },
  { id: "m4m", name: "Men for Men", description: "Men seeking men for romantic connection" },
  { id: "w4w", name: "Women for Women", description: "Women seeking women for romantic connection" },
  { id: "trans", name: "Transgender Personals", description: "Transgender dating and personals" },
  { id: "misc", name: "Miscellaneous", description: "Alternative and open-minded connections" },
];

export const MEMBERSHIP_TIERS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: [
      "2 Active Ads",
      "8 Photos per listing",
      "1 Video (YouTube only)",
      "'Available Now' every 6 hours (4h duration)",
      "Bump to top every 4 hours"
    ],
    badge: null
  },
  {
    id: "basic",
    name: "Basic",
    price: 49,
    features: [
      "3 Ads (Max 2 per city category)",
      "16 Images per listing",
      "2 Video uploads",
      "'Available Now' anytime",
      "Bump listings every 2 hours",
      "Basic Badge",
      "Appears in Paid Listings filter"
    ],
    badge: "Basic"
  },
  {
    id: "vip",
    name: "VIP",
    price: 99,
    features: [
      "4 Active Ads",
      "32 Images per listing",
      "4 Video uploads",
      "'Available Now' anytime",
      "Bump listings every hour",
      "VIP Badge",
      "Appears in Paid Listings filter",
      "10% off Upgrades"
    ],
    badge: "VIP"
  },
  {
    id: "elite",
    name: "Elite",
    price: 199,
    features: [
      "5 Active Ads",
      "40 Images per listing",
      "8 Video uploads",
      "'Available Now' anytime",
      "Bump listings every 30 minutes",
      "Elite Badge",
      "Appears in Paid Listings filter",
      "15% off Upgrades"
    ],
    badge: "Elite"
  }
];

export const UPGRADES = [
  {
    id: "highlight",
    name: "Highlight Listing",
    description: "Colored background and prominent border to stand out.",
    icon: Star,
    price: 5
  },
  {
    id: "specials",
    name: "Specials Tag",
    description: "Display a 'Limited Time Offer' badge on your profile.",
    icon: Clock,
    price: 3
  },
  {
    id: "slideshow",
    name: "Image Slideshow",
    description: "Rotating images on search results page.",
    icon: Users,
    price: 10
  },
  {
    id: "paid_filter",
    name: "Paid Listing Access",
    description: "Appear in 'Paid Listings' filter without full membership.",
    icon: ShieldCheck,
    price: 15
  },
  {
    id: "bump_anytime",
    name: "Bump Anytime",
    description: "Instantly move to top, bypassing cooldowns.",
    icon: Zap,
    price: 2
  },
  {
    id: "homepage",
    name: "Homepage Feature",
    description: "Exclusive spot on the homepage (Limited availability).",
    icon: Gem,
    price: 50
  },
  {
    id: "top_banner",
    name: "Top Banner",
    description: "Large banner above listings in specific city/category.",
    icon: PartyPopper,
    price: 25
  },
  {
    id: "bottom_banner",
    name: "Bottom Banner",
    description: "Large banner below listings in specific city/category.",
    icon: PartyPopper,
    price: 20
  }
];

// Placeholder for stock images
import img1 from '@assets/stock_images/fashion_model_portra_eac8e2f7.jpg';
import img2 from '@assets/stock_images/fashion_model_portra_2a83075e.jpg';
import img3 from '@assets/stock_images/fashion_model_portra_c1328468.jpg';
import img4 from '@assets/stock_images/fashion_model_portra_e3334783.jpg';

export const BANNERS = [
  {
    id: "b1",
    type: "top",
    image: img1,
    title: "Sasha V. - Available Tonight",
    subtitle: "The ultimate VIP experience in New York",
    link: "/profile/1"
  },
  {
    id: "b2",
    type: "bottom",
    image: img3,
    title: "Mistress K - Now Accepting New Subs",
    subtitle: "Apply within. Serious inquiries only.",
    link: "/profile/3"
  },
  {
    id: "b3",
    type: "interstitial",
    image: img1,
    title: "Elena - High Class Companion",
    subtitle: "Visiting your city for a limited time",
    link: "/profile/5"
  }
];

export const LISTINGS = [
  {
    id: "1",
    name: "Sasha V.",
    age: 24,
    location: "New York, NY",
    category: "Escorts",
    subcategory: "Female Escorts",
    image: img1,
    verified: true,
    vip: true,
    rating: 4.9,
    reviews: 124,
    price: 300,
    tags: ["GFE", "Dinner Dates", "Travel"],
    description: "Elegant and sophisticated companion for gentlemen who appreciate the finer things in life.",
    upgrades: ["highlight", "vip"],
    specials: "Weekend Rate: $250/hr"
  },
  {
    id: "2",
    name: "Luna Star",
    age: 21,
    location: "Los Angeles, CA",
    category: "Massage",
    subcategory: "Nuru Massage",
    image: img2,
    verified: true,
    vip: false,
    rating: 4.8,
    reviews: 89,
    price: 250,
    tags: ["Nuru", "Tantric", "Relaxing"],
    description: "Experience the ultimate relaxation with my magic touch. Certified masseuse.",
    upgrades: ["specials"],
    specials: "First time client discount"
  },
  {
    id: "3",
    name: "Mistress K",
    age: 28,
    location: "Chicago, IL",
    category: "Dommes",
    subcategory: "Dominatrix",
    image: img3,
    verified: true,
    vip: true,
    rating: 5.0,
    reviews: 210,
    price: 400,
    tags: ["Femdom", "Latex", "Roleplay"],
    description: "Bow down. I am here to take control. Serious inquiries only.",
    upgrades: ["highlight", "vip", "slideshow"]
  },
  {
    id: "4",
    name: "Bella Rose",
    age: 23,
    location: "Miami, FL",
    category: "Companions",
    subcategory: "Event Plus One",
    image: img4,
    verified: false,
    vip: false,
    rating: 4.7,
    reviews: 45,
    price: 200,
    tags: ["Party", "Events", "Fun"],
    description: "Your perfect plus one for any event. Fun, bubbly, and always the life of the party.",
    upgrades: []
  },
   {
    id: "5",
    name: "Elena",
    age: 25,
    location: "Las Vegas, NV",
    category: "Escorts",
    subcategory: "Female Escorts",
    image: img1, // Reusing image for demo
    verified: true,
    vip: true,
    rating: 4.9,
    reviews: 150,
    price: 500,
    tags: ["High Class", "VIP", "Casino"],
    description: "Exclusive companionship for high rollers.",
    upgrades: ["homepage", "vip"]
  },
  {
    id: "6",
    name: "Jasmine",
    age: 22,
    location: "Houston, TX",
    category: "Massage",
    subcategory: "Deep Tissue",
    image: img2, // Reusing image for demo
    verified: true,
    vip: false,
    rating: 4.6,
    reviews: 60,
    price: 180,
    tags: ["Deep Tissue", "Swedish"],
    description: "Professional massage therapy to melt your stress away.",
    upgrades: []
  },
  {
    id: "p1",
    type: "personal",
    name: "Seeking Fun Tonight",
    age: 30,
    location: "Denver, CO",
    category: "w4m",
    image: null, // Personals might not always have images or use placeholders
    description: "Looking for a gentleman for a nice dinner and conversation.",
    date: "2 hours ago"
  }
];
