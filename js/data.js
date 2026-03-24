// Mock data for RepairNow application

const TECHNICIANS = [
  { id: 1, name: "Rajesh Kumar", specialty: "Electrician", category: "electrician", rating: 4.8, reviews: 156, experience: 8, price: 499, location: "2.3 km away", bio: "Certified electrician with expertise in residential and commercial wiring, panel upgrades, and smart home installations.", avatar: "RK", verified: true, phone: "+91 98765 43210", skills: ["Wiring", "Panel Upgrade", "Smart Home", "Lighting"], completedJobs: 312, approved: true },
  { id: 2, name: "Suresh Patel", specialty: "Plumber", category: "plumber", rating: 4.9, reviews: 203, experience: 12, price: 399, location: "1.8 km away", bio: "Master plumber specializing in leak detection, pipe repair, bathroom renovation, and water heater installation.", avatar: "SP", verified: true, phone: "+91 98765 43211", skills: ["Leak Repair", "Pipe Fitting", "Bathroom Renovation", "Water Heater"], completedJobs: 487, approved: true },
  { id: 3, name: "Vikram Singh", specialty: "Carpenter", category: "carpenter", rating: 4.7, reviews: 98, experience: 10, price: 599, location: "3.1 km away", bio: "Expert carpenter with a passion for custom furniture, kitchen cabinets, door installations, and wood restoration.", avatar: "VS", verified: true, phone: "+91 98765 43212", skills: ["Custom Furniture", "Cabinet Making", "Door Installation", "Wood Restoration"], completedJobs: 245, approved: true },
  { id: 4, name: "Amit Sharma", specialty: "Appliance Repair", category: "appliance", rating: 4.6, reviews: 134, experience: 6, price: 449, location: "4.0 km away", bio: "Specialized in repairing washing machines, refrigerators, microwaves, and air conditioners of all major brands.", avatar: "AS", verified: true, phone: "+91 98765 43213", skills: ["Washing Machine", "Refrigerator", "AC Repair", "Microwave"], completedJobs: 198, approved: true },
  { id: 5, name: "Deepak Verma", specialty: "Electrician", category: "electrician", rating: 4.5, reviews: 87, experience: 5, price: 449, location: "5.2 km away", bio: "Skilled electrician focusing on home automation, security systems, and energy-efficient solutions.", avatar: "DV", verified: true, phone: "+91 98765 43214", skills: ["Home Automation", "Security Systems", "Energy Efficiency", "EV Charger"], completedJobs: 167, approved: true },
  { id: 6, name: "Pradeep Rao", specialty: "Plumber", category: "plumber", rating: 4.4, reviews: 76, experience: 7, price: 379, location: "2.9 km away", bio: "Experienced plumber handling all types of plumbing emergencies, drain cleaning, and fixture installations.", avatar: "PR", verified: true, phone: "+91 98765 43215", skills: ["Emergency Plumbing", "Drain Cleaning", "Fixture Install", "Gas Lines"], completedJobs: 156, approved: true },
  { id: 7, name: "Manoj Gupta", specialty: "Carpenter", category: "carpenter", rating: 4.9, reviews: 178, experience: 15, price: 699, location: "1.5 km away", bio: "Award-winning carpenter known for bespoke furniture design, modular kitchens, and architectural woodwork.", avatar: "MG", verified: true, phone: "+91 98765 43216", skills: ["Modular Kitchen", "Bespoke Furniture", "Architectural Wood", "Flooring"], completedJobs: 523, approved: true },
  { id: 8, name: "Ramesh Joshi", specialty: "Appliance Repair", category: "appliance", rating: 4.3, reviews: 62, experience: 4, price: 399, location: "3.7 km away", bio: "Certified appliance technician with factory training from Samsung, LG, and Whirlpool for all home appliances.", avatar: "RJ", verified: false, phone: "+91 98765 43217", skills: ["Samsung Certified", "LG Certified", "Whirlpool", "Installation"], completedJobs: 89, approved: false },
  { id: 9, name: "Karan Mehta", specialty: "Electrician", category: "electrician", rating: 4.7, reviews: 112, experience: 9, price: 549, location: "2.0 km away", bio: "Licensed electrician with deep expertise in industrial wiring, transformer maintenance, and solar panel installation.", avatar: "KM", verified: true, phone: "+91 98765 43218", skills: ["Solar Panels", "Industrial Wiring", "Transformer", "Generator"], completedJobs: 278, approved: true },
  { id: 10, name: "Nitin Agarwal", specialty: "Plumber", category: "plumber", rating: 4.8, reviews: 145, experience: 11, price: 459, location: "1.2 km away", bio: "Expert plumber specializing in water purification systems, swimming pool plumbing, and rainwater harvesting.", avatar: "NA", verified: true, phone: "+91 98765 43219", skills: ["Water Purification", "Pool Plumbing", "Rainwater Harvest", "Sewer Lines"], completedJobs: 367, approved: true }
];

const REVIEWS_DATA = {
  1: [
    { user: "Anita M.", avatar: "AM", rating: 5, date: "Feb 2026", text: "Rajesh was fantastic! Fixed my entire wiring in just 3 hours. Very professional and clean work." },
    { user: "Vikash T.", avatar: "VT", rating: 5, date: "Jan 2026", text: "Excellent work on my smart home setup. Very knowledgeable about the latest technology." },
    { user: "Priya S.", avatar: "PS", rating: 4, date: "Jan 2026", text: "Good work overall. Was slightly late but made up for it with quality service." }
  ],
  2: [
    { user: "Meena R.", avatar: "MR", rating: 5, date: "Mar 2026", text: "Suresh fixed a critical leak within hours of my call. Lifesaver!" },
    { user: "Rohit K.", avatar: "RK", rating: 5, date: "Feb 2026", text: "Complete bathroom renovation done beautifully. Highly recommend!" }
  ],
  7: [
    { user: "Sanjay P.", avatar: "SP", rating: 5, date: "Mar 2026", text: "Manoj designed and built a stunning modular kitchen. True craftsman!" },
    { user: "Neha D.", avatar: "ND", rating: 5, date: "Feb 2026", text: "Beautiful custom bookshelf. Exceeded all my expectations." },
    { user: "Arjun L.", avatar: "AL", rating: 5, date: "Jan 2026", text: "The best carpenter I've ever hired. Perfect attention to every detail." }
  ]
};

let BOOKINGS = [
  { id: 1001, techId: 2, techName: "Suresh Patel", category: "Plumber", service: "Leak Repair", status: "in-progress", date: "2026-03-15", time: "10:00 AM", address: "42, MG Road, Sector 15", price: 399, userName: "You" },
  { id: 1002, techId: 7, techName: "Manoj Gupta", category: "Carpenter", service: "Furniture Repair", status: "pending", date: "2026-03-17", time: "2:00 PM", address: "42, MG Road, Sector 15", price: 699, userName: "You" },
  { id: 1003, techId: 1, techName: "Rajesh Kumar", category: "Electrician", service: "Wiring Repair", status: "completed", date: "2026-03-10", time: "11:00 AM", address: "42, MG Road, Sector 15", price: 499, userName: "You" }
];

const CHAT_MESSAGES = [
  { sender: "tech", text: "Hello! I'm on my way to your location.", time: "10:05 AM" },
  { sender: "user", text: "Great! How long will it take?", time: "10:06 AM" },
  { sender: "tech", text: "I should be there in about 15 minutes. Please keep the main gate open.", time: "10:07 AM" },
  { sender: "user", text: "Sure, I'll keep it open. See you soon!", time: "10:08 AM" },
  { sender: "tech", text: "I've arrived! Coming to the door now.", time: "10:22 AM" }
];

const ADMIN_USERS = [
  { id: 1, name: "Anita Mehta", email: "anita@email.com", phone: "+91 99887 76655", joined: "Jan 2026", bookings: 5, status: "active" },
  { id: 2, name: "Rohit Kapoor", email: "rohit@email.com", phone: "+91 99887 76656", joined: "Feb 2026", bookings: 3, status: "active" },
  { id: 3, name: "Priya Sharma", email: "priya@email.com", phone: "+91 99887 76657", joined: "Feb 2026", bookings: 8, status: "active" },
  { id: 4, name: "Vikash Tiwari", email: "vikash@email.com", phone: "+91 99887 76658", joined: "Mar 2026", bookings: 1, status: "active" },
  { id: 5, name: "Sneha Jain", email: "sneha@email.com", phone: "+91 99887 76659", joined: "Mar 2026", bookings: 0, status: "suspended" }
];

const ADMIN_COMPLAINTS = [
  { id: 1, user: "Priya Sharma", tech: "Deepak Verma", subject: "Late arrival", text: "Technician arrived 45 minutes late without any prior notice.", status: "open", date: "Mar 14, 2026" },
  { id: 2, user: "Rohit Kapoor", tech: "Ramesh Joshi", subject: "Incomplete work", text: "The repair was not completed properly. AC still not cooling.", status: "open", date: "Mar 12, 2026" },
  { id: 3, user: "Anita Mehta", tech: "Pradeep Rao", subject: "Overcharging", text: "Was charged extra for materials not listed on the booking.", status: "resolved", date: "Mar 8, 2026" }
];

const ANALYTICS = {
  totalBookings: 1247,
  activeUsers: 856,
  totalTechnicians: 43,
  revenue: "₹5,84,300",
  monthlyBookings: [85, 92, 78, 105, 120, 135, 142, 158, 167, 178, 195, 210],
  categoryBreakdown: { Electrician: 35, Plumber: 30, Carpenter: 20, Appliance: 15 }
};
