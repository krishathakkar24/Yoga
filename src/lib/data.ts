
export const yogaStyles = [
  {
    id: 'style-vinyasa',
    name: 'Vinyasa',
    description: 'A dynamic practice that links movement with breath. Classes are known for their fluid, movement-intensive sequences.',
  },
  {
    id: 'style-hatha',
    name: 'Hatha',
    description: 'A traditional and slower-paced style. It focuses on basic poses, alignment, and breathing to build a strong foundation.',
  },
  {
    id: 'style-restorative',
    name: 'Restorative',
    description: 'A gentle, passive practice that uses props to support the body. It helps to deeply relax and rejuvenate the mind and body.',
  },
];

export const yogaPoses = [
  {
    id: 'pose-downward-dog',
    name: 'Downward-Facing Dog',
    sanskritName: 'Adho Mukha Svanasana',
    tip: 'Press firmly through your palms and lift your hips high to create an inverted "V" shape. Let your head hang freely.',
  },
  {
    id: 'pose-warrior-2',
    name: 'Warrior II',
    sanskritName: 'Virabhadrasana II',
    tip: 'Keep your front knee directly above your ankle and extend your arms parallel to the floor, gazing over your front fingertips.',
  },
  {
    id: 'pose-tree',
    name: 'Tree Pose',
    sanskritName: 'Vrksasana',
    tip: 'Find a fixed point to gaze at to help with balance. Press your foot firmly into your thigh and your thigh back into your foot.',
  },
];

export const poseOfTheDay = yogaPoses[0];

export const communityArticles = [
  {
    id: 'article-beginner-tips',
    title: 'Yoga Tips for Beginners',
    excerpt: 'Starting yoga is an exciting step towards better well-being. Don\'t worry about being flexible; focus on your breath. Inhale as you extend, exhale as you deepen. Invest in a good mat for support and listen to your body—never push into pain.',
    author: 'YogaZen Team',
    date: '2024-06-01',
  },
  {
    id: 'article-mindfulness',
    title: 'Mindfulness Practices for Every Day',
    excerpt: 'Incorporate mindfulness beyond the mat. Start with a 5-minute morning meditation, focusing only on your breath. Practice mindful eating by savoring each bite. Take short "mindfulness breaks" during your day to simply observe your surroundings without judgment.',
    author: 'YogaZen Team',
    date: '2024-06-08',
  },
  {
    id: 'article-choose-style',
    title: 'How to Choose Your Yoga Style',
    excerpt: 'For a high-energy, workout-style practice, try Vinyasa or Power Yoga. If you seek relaxation and deep stretching, Restorative or Yin is your go-to. For a classic, foundational practice, Hatha offers a balanced approach. Experiment to find what your body needs.',
    author: 'YogaZen Team',
    date: '2024-06-15',
  },
  {
    id: 'article-nutrition',
    title: 'Nutrition for Yogis',
    excerpt: 'Hydration is key—drink plenty of water throughout the day. Before practice, opt for a light snack like a banana. Post-practice, replenish with a balanced meal of protein, complex carbs, and healthy fats, like a quinoa bowl with roasted vegetables.',
    author: 'YogaZen Team',
    date: '2024-06-22',
  },
  {
    id: 'article-chair-yoga',
    title: 'Chair Yoga for Office Workers',
    excerpt: 'Counteract a sedentary day from your desk. Practice seated cat-cow to mobilize your spine. Do gentle neck rolls to release tension. Extend your legs for a hamstring stretch. These simple movements can dramatically improve your posture and energy levels.',
    author: 'YogaZen Team',
    date: '2024-06-29',
  },
  {
    id: 'article-meditation-techniques',
    title: 'Meditation Techniques Explained',
    excerpt: 'Not all meditation is about "clearing your mind." Breath Awareness (pranayama) focuses on the sensation of breathing. Body Scan meditation brings awareness to different parts of your body. Visualization involves creating a peaceful mental image. Explore which connects with you.',
    author: 'YogaZen Team',
    date: '2024-07-06',
  }
];

export const instructors = [
  {
    id: 'instructor-1',
    name: 'Jessica Miles',
    location: 'San Francisco, CA',
    styles: ['Vinyasa', 'Power Yoga'],
  },
  {
    id: 'instructor-2',
    name: 'David Chen',
    location: 'New York, NY',
    styles: ['Hatha', 'Restorative'],
  },
  {
    id: 'instructor-3',
    name: 'Priya Patel',
    location: 'Online',
    styles: ['Yin', 'Meditation'],
  },
  {
    id: 'instructor-4',
    name: 'Maria Garcia',
    location: 'Austin, TX',
    styles: ['Ashtanga', 'Vinyasa'],
  },
];

export const classSchedule = [
  { id: 'c1', className: 'Sunrise Vinyasa', instructorId: 'instructor-1', dayOfWeek: 'Monday', time: '7:00 AM - 8:00 AM', style: 'Vinyasa' },
  { id: 'c2', className: 'Gentle Hatha', instructorId: 'instructor-2', dayOfWeek: 'Monday', time: '10:00 AM - 11:00 AM', style: 'Hatha' },
  { id: 'c3', className: 'Power Yoga', instructorId: 'instructor-4', dayOfWeek: 'Monday', time: '6:00 PM - 7:00 PM', style: 'Power Yoga' },
  { id: 'c4', className: 'Flow & Restore', instructorId: 'instructor-1', dayOfWeek: 'Tuesday', time: '9:00 AM - 10:00 AM', style: 'Vinyasa' },
  { id: 'c5', className: 'Yin & Meditation', instructorId: 'instructor-3', dayOfWeek: 'Tuesday', time: '7:00 PM - 8:15 PM', style: 'Yin' },
  { id: 'c6', className: 'Morning Ashtanga', instructorId: 'instructor-4', dayOfWeek: 'Wednesday', time: '6:30 AM - 8:00 AM', style: 'Ashtanga' },
  { id: 'c7', className: 'Restorative Yoga', instructorId: 'instructor-2', dayOfWeek: 'Wednesday', time: '5:30 PM - 6:30 PM', style: 'Restorative' },
  { id: 'c8', className: 'Vinyasa Level 2', instructorId: 'instructor-1', dayOfWeek: 'Thursday', time: '6:00 PM - 7:15 PM', style: 'Vinyasa' },
  { id: 'c9', className: 'Deep Stretch Yin', instructorId: 'instructor-3', dayOfWeek: 'Thursday', time: '7:30 PM - 8:30 PM', style: 'Yin' },
  { id: 'c10', className: 'Foundation Hatha', instructorId: 'instructor-2', dayOfWeek: 'Friday', time: '10:00 AM - 11:00 AM', style: 'Hatha' },
  { id: 'c11', className: 'Happy Hour Flow', instructorId: 'instructor-4', dayOfWeek: 'Friday', time: '5:00 PM - 6:00 PM', style: 'Vinyasa' },
  { id: 'c12', className: 'Weekend Warrior Vinyasa', instructorId: 'instructor-1', dayOfWeek: 'Saturday', time: '9:30 AM - 10:45 AM', style: 'Vinyasa' },
  { id: 'c13', className: 'Community Class', instructorId: 'instructor-4', dayOfWeek: 'Saturday', time: '11:00 AM - 12:00 PM', style: 'All Levels' },
  { id: 'c14', className: 'Sunday Deep Relaxation', instructorId: 'instructor-2', dayOfWeek: 'Sunday', time: '4:00 PM - 5:15 PM', style: 'Restorative' },
];

export const yogaRetreats = [
  {
    id: 'retreat-bali',
    title: 'Bali Bliss Yoga & Meditation Retreat',
    location: 'Ubud, Bali',
    date: 'October 15-22, 2024',
    price: 2500,
    tags: ['Retreat', 'Meditation', 'Vinyasa'],
    description: 'Escape to the spiritual heart of Bali for a 7-day immersion into yoga, meditation, and culture. Reconnect with yourself amidst lush rice paddies and serene temples.',
    itinerary: [
      'Daily Vinyasa & Yin Yoga Sessions',
      'Guided Meditations and Pranayama',
      'Balinese cultural workshops',
      'Healthy, locally-sourced organic meals',
      'Excursion to Tirta Empul water temple',
    ]
  },
  {
    id: 'workshop-inversions',
    title: 'Inversion & Arm Balance Workshop',
    location: 'Online',
    date: 'September 5, 2024',
    price: 75,
    tags: ['Workshop', 'Advanced', 'Online'],
    description: 'Flip your perspective in this 3-hour online workshop! We will break down the fundamentals of inversions like headstands and arm balances like crow pose in a safe and accessible way.',
    itinerary: [
      'Warm-up and core strengthening drills',
      'Step-by-step breakdown of key poses',
      'Partner exercises and spotter training (for in-person)',
      'Techniques for building confidence and overcoming fear',
      'Q&A Session',
    ]
  },
  {
    id: 'retreat-desert',
    title: 'Desert Oasis Restorative Getaway',
    location: 'Joshua Tree, CA',
    date: 'November 1-4, 2024',
    price: 1800,
    tags: ['Retreat', 'Restorative', 'Nature'],
    description: 'Join us for a weekend of deep rest and rejuvenation under the expansive desert sky. This retreat focuses on restorative yoga, sound baths, and stargazing to reset your nervous system.',
    itinerary: [
      'Gentle & Restorative Yoga Practices',
      'Crystal Bowl Sound Baths',
      'Guided Stargazing and Night Walks',
      'Silent Reflection and Journaling time',
      'Nourishing vegetarian cuisine',
    ]
  }
];
