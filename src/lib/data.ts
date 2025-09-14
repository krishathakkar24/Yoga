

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
    slug: 'yoga-tips-for-beginners',
    title: 'Yoga Tips for Beginners',
    excerpt: 'Starting yoga is an exciting step towards better well-being. Don\'t worry about being flexible; focus on your breath. Inhale as you extend, exhale as you deepen. Invest in a good mat for support and listen to your body—never push into pain.',
    author: 'YogaZen Team',
    date: '2024-06-01',
    content: `
      <p>Starting yoga can be one of the most rewarding decisions for your physical and mental health. But it can also feel intimidating. Here are some essential tips to help you begin your journey with confidence:</p>
      <ul class="list-disc pl-5 space-y-2 my-4">
        <li><strong>Don't Worry About Flexibility:</strong> A common myth is that you need to be flexible to do yoga. In reality, yoga helps you <em>become</em> more flexible. Start where you are and celebrate small improvements.</li>
        <li><strong>Focus on Your Breath:</strong> Your breath (or <em>pranayama</em>) is the anchor of your practice. A simple rule is to inhale when you create space or lift, and exhale when you contract or deepen a pose. Conscious breathing calms the nervous system and keeps you present.</li>
        <li><strong>Invest in a Good Mat:</strong> A quality yoga mat provides cushioning for your joints and a non-slip surface for stability. It’s a worthwhile investment that makes your practice safer and more comfortable.</li>
        <li><strong>Listen to Your Body:</strong> This is the golden rule of yoga. Avoid pushing into sharp pain. There's a difference between the discomfort of a deep stretch and the pain of an injury. If something hurts, gently back off.</li>
        <li><strong>Start with Beginner Classes:</strong> Look for classes labeled "beginner," "foundations," or "gentle." These classes will move at a slower pace and provide more detailed instruction on alignment.</li>
      </ul>
      <p>Remember, yoga is a personal journey, not a competition. Be patient with yourself, stay consistent, and enjoy the process of discovering what your body and mind can do.</p>
    `
  },
  {
    id: 'article-mindfulness',
    slug: 'mindfulness-practices-for-every-day',
    title: 'Mindfulness Practices for Every Day',
    excerpt: 'Incorporate mindfulness beyond the mat. Start with a 5-minute morning meditation, focusing only on your breath. Practice mindful eating by savoring each bite. Take short "mindfulness breaks" during your day to simply observe your surroundings without judgment.',
    author: 'YogaZen Team',
    date: '2024-06-08',
    content: `
      <p>Mindfulness is the practice of being present and fully engaged with whatever we’re doing at the moment — free from distraction or judgment. Here’s how you can weave mindfulness into your daily life:</p>
      <ul class="list-disc pl-5 space-y-2 my-4">
        <li><strong>Morning Meditation:</strong> Start your day with just five minutes of silence. Sit comfortably, close your eyes, and bring your full attention to the sensation of your breath. When your mind wanders (which it will), gently guide it back to your breath.</li>
        <li><strong>Mindful Eating:</strong> Transform your meals into a meditation. Put away your phone and turn off the TV. Pay attention to the colors, smells, textures, and tastes of your food. Chew slowly and savor each bite. This not only enhances enjoyment but also improves digestion.</li>
        <li><strong>The "Mindfulness Break":</strong> Instead of scrolling through social media on your break, take a few moments to anchor yourself in the present. Notice five things you can see, four things you can feel, three things you can hear, two things you can smell, and one thing you can taste.</li>
        <li><strong>Mindful Walking:</strong> Whether you're walking to your car or around the block, pay attention to the sensation of your feet on the ground. Feel the rhythm of your steps and the movement of your body.</li>
        <li><strong>Single-Tasking:</strong> In a world that glorifies multitasking, choose to do one thing at a time. When you're washing the dishes, just wash the dishes. When you're talking to someone, give them your full attention. This builds concentration and reduces feelings of being overwhelmed.</li>
      </ul>
      <p>By integrating these simple practices, you can reduce stress, improve focus, and cultivate a deeper sense of peace and awareness throughout your day.</p>
    `
  },
  {
    id: 'article-choose-style',
    slug: 'how-to-choose-your-yoga-style',
    title: 'How to Choose Your Yoga Style',
    excerpt: 'For a high-energy, workout-style practice, try Vinyasa or Power Yoga. If you seek relaxation and deep stretching, Restorative or Yin is your go-to. For a classic, foundational practice, Hatha offers a balanced approach. Experiment to find what your body needs.',
    author: 'YogaZen Team',
    date: '2024-06-15',
    content: `
      <p>With so many different styles of yoga available, it can be tricky to know which one is right for you. Here’s a breakdown of some of the most popular styles to help you decide:</p>
      <h4 class="font-bold my-2">For a Dynamic Workout:</h4>
      <p><strong>Vinyasa & Power Yoga:</strong> These styles link movement with breath in a flowing sequence. Classes are often set to music and offer a vigorous, full-body workout. If you like to move and build a sweat, Vinyasa is a great choice. Power Yoga is a more fitness-oriented version of Vinyasa.</p>
      <h4 class="font-bold my-2">For Deep Relaxation & Flexibility:</h4>
      <p><strong>Yin & Restorative Yoga:</strong> These are slow, passive practices. In Yin Yoga, poses are held for several minutes to target deep connective tissues. In Restorative Yoga, the body is fully supported by props (bolsters, blankets, blocks) to allow for deep relaxation and healing. Both are excellent for reducing stress and increasing flexibility.</p>
      <h4 class="font-bold my-2">For a Foundational & Alignment-Focused Practice:</h4>
      <p><strong>Hatha & Iyengar Yoga:</strong> Hatha is an umbrella term for the physical practice of yoga, but in modern studios, it refers to a slower-paced class focused on holding basic poses and learning proper alignment. Iyengar Yoga is a very precise style that uses props to help students achieve perfect alignment in each pose.</p>
      <h4 class="font-bold my-2">For Heat & Detoxification:</h4>
      <p><strong>Bikram & Hot Yoga:</strong> These classes take place in a heated room. Bikram follows a specific sequence of 26 poses and two breathing exercises. Hot Yoga can refer to any style of yoga practiced in a heated environment. The heat helps to warm the muscles for deeper stretching and promotes detoxification through sweat.</p>
      <p>The best way to find your favorite style is to experiment! Try a few different classes and see what resonates most with your body, mind, and goals.</p>
    `
  },
  {
    id: 'article-nutrition',
    slug: 'nutrition-for-yogis',
    title: 'Nutrition for Yogis',
    excerpt: 'Hydration is key—drink plenty of water throughout the day. Before practice, opt for a light snack like a banana. Post-practice, replenish with a balanced meal of protein, complex carbs, and healthy fats, like a quinoa bowl with roasted vegetables.',
    author: 'YogaZen Team',
    date: '2024-06-22',
    content: `
      <p>What you eat can have a significant impact on your yoga practice, affecting your energy levels, focus, and recovery. Here are some nutritional guidelines to support your journey on and off the mat.</p>
      <h4 class="font-bold my-2">Hydration is Non-Negotiable</h4>
      <p>Dehydration can lead to muscle cramps, fatigue, and dizziness. Drink plenty of water throughout the day, not just right before class. Add a slice of lemon or cucumber for flavor and extra nutrients.</p>
      <h4 class="font-bold my-2">Pre-Practice Fuel</h4>
      <p>Practicing on a full stomach can be uncomfortable. Eat a large meal at least 2-3 hours before class. If you need a snack closer to practice time (30-60 minutes before), choose something light and easily digestible. Good options include:</p>
      <ul class="list-disc pl-5 space-y-2 my-4">
        <li>A banana</li>
        <li>A small handful of almonds</li>
        <li>A piece of toast with avocado</li>
      </ul>
      <h4 class="font-bold my-2">Post-Practice Recovery</h4>
      <p>After a yoga session, especially a vigorous one, it’s important to replenish your body. Aim for a balanced meal within an hour or two of finishing your practice. Your meal should include:</p>
      <ul class="list-disc pl-5 space-y-2 my-4">
        <li><strong>Protein:</strong> To repair and build muscle (e.g., lentils, chickpeas, tofu, fish, chicken).</li>
        <li><strong>Complex Carbohydrates:</strong> To restore glycogen stores (e.g., quinoa, sweet potatoes, brown rice).</li>
        <li><strong>Healthy Fats:</strong> To reduce inflammation (e.g., avocado, nuts, seeds, olive oil).</li>
      </ul>
      <p>A quinoa bowl with roasted vegetables, chickpeas, and a tahini dressing is a perfect example of a post-yoga meal. Listening to your body's hunger cues and choosing whole, nutrient-dense foods will enhance the benefits of your practice.</p>
    `
  },
  {
    id: 'article-chair-yoga',
    slug: 'chair-yoga-for-office-workers',
    title: 'Chair Yoga for Office Workers',
    excerpt: 'Counteract a sedentary day from your desk. Practice seated cat-cow to mobilize your spine. Do gentle neck rolls to release tension. Extend your legs for a hamstring stretch. These simple movements can dramatically improve your posture and energy levels.',
    author: 'YogaZen Team',
    date: '2024-06-29',
    content: `
      <p>Long hours at a desk can lead to back pain, neck tension, and poor posture. The good news is you can combat these effects with simple yoga stretches done right from your chair. Try this sequence anytime you need a midday reset.</p>
      <h4 class="font-bold my-2">1. Seated Cat-Cow</h4>
      <p>Sit on the edge of your chair with your feet flat on the floor. On an inhale, arch your back, lift your chest, and look up (Cow). On an exhale, round your spine, drop your chin to your chest, and press your mid-back towards the back of the chair (Cat). Repeat 5-8 times to mobilize your spine.</p>
      <h4 class="font-bold my-2">2. Neck Rolls</h4>
      <p>Sit tall and gently drop your right ear towards your right shoulder. Hold for three breaths. Then, slowly roll your chin down to your chest and over to the left side, bringing your left ear towards your left shoulder. Hold for three breaths. Repeat 2-3 times on each side.</p>
      <h4 class="font-bold my-2">3. Seated Twist</h4>
      <p>Sit tall and on an exhale, twist your torso to the right, placing your left hand on your right knee and your right hand on the back or side of the chair. Use the chair to gently deepen the twist. Hold for 3-5 breaths, then repeat on the other side.</p>
      <h4 class="font-bold my-2">4. Seated Figure-Four Stretch</h4>
      <p>Cross your right ankle over your left knee, keeping your right foot flexed. If this is enough of a stretch for your outer hip, stay here. To go deeper, gently fold forward over your legs. Hold for 5 breaths and switch sides.</p>
      <h4 class="font-bold my-2">5. Hamstring Stretch</h4>
      <p>Extend your right leg straight out in front of you with your heel on the floor. Sit tall and hinge at your hips, folding forward until you feel a stretch in the back of your right leg. Hold for 5 breaths and repeat with the left leg.</p>
      <p>These simple movements can make a huge difference in your physical and mental well-being during the workday.</p>
    `
  },
  {
    id: 'article-meditation-techniques',
    slug: 'meditation-techniques-explained',
    title: 'Meditation Techniques Explained',
    excerpt: 'Not all meditation is about "clearing your mind." Breath Awareness (pranayama) focuses on the sensation of breathing. Body Scan meditation brings awareness to different parts of your body. Visualization involves creating a peaceful mental image. Explore which connects with you.',
    author: 'YogaZen Team',
    date: '2024-07-06',
    content: `
      <p>Meditation is a practice that trains attention and awareness. While often associated with "clearing the mind," it encompasses a variety of techniques. Here are a few to explore:</p>
      <h4 class="font-bold my-2">1. Breath Awareness Meditation</h4>
      <p>This is one of the most fundamental meditation techniques. Find a comfortable seated position. Close your eyes and bring your attention to the natural rhythm of your breath. Notice the sensation of the air entering and leaving your nostrils, or the gentle rise and fall of your abdomen. Your mind will wander. Each time it does, simply acknowledge it without judgment and gently return your focus to your breath. This technique builds concentration and presence.</p>
      <h4 class="font-bold my-2">2. Body Scan Meditation</h4>
      <p>Typically done lying down, the body scan involves bringing focused attention to different parts of your body, one at a time. You might start at your toes and slowly work your way up to the crown of your head. For each body part, you simply notice any sensations—warmth, coolness, tingling, pressure—without trying to change them. This practice enhances body awareness and can be deeply relaxing.</p>
      <h4 class="font-bold my-2">3. Loving-Kindness Meditation</h4>
      <p>This practice cultivates feelings of warmth, kindness, and compassion for yourself and others. You silently repeat a series of phrases, such as "May I be happy. May I be healthy. May I be safe. May I live with ease." You then extend these wishes to loved ones, neutral people, difficult people, and eventually all living beings. It's a powerful way to develop a more positive and open-hearted state of mind.</p>
      <h4 class="font-bold my-2">4. Visualization Meditation</h4>
      <p>This technique uses your imagination to create a peaceful and serene mental environment. You might imagine yourself walking on a quiet beach, sitting in a beautiful forest, or being surrounded by a healing, white light. Engage all your senses in the visualization—what do you see, hear, smell, and feel? This can be a wonderful way to reduce anxiety and promote relaxation.</p>
      <p>There is no "right" way to meditate. Experiment with these different techniques to discover which one resonates most with you and your needs.</p>
    `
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
