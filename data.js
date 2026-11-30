const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const categories = [
  { name: 'Development', icon: 'Code2', count: 3 },
  { name: 'Design', icon: 'Palette', count: 2 },
  { name: 'Data & AI', icon: 'Brain', count: 2 },
  { name: 'Marketing', icon: 'Megaphone', count: 1 },
  { name: 'Business', icon: 'Briefcase', count: 1 }
]

export const instructors = [
  { id: 'i1', name: 'Aarav Mehta', role: 'Senior Engineer, ex-Google', img: u('photo-1507003211169-0a1dd7228f2d', 400), students: '48k', rating: 4.9, bio: '12 years building web platforms used by millions.' },
  { id: 'i2', name: 'Sofia Laurent', role: 'Principal Product Designer', img: u('photo-1494790108377-be9c29b29330', 400), students: '36k', rating: 4.8, bio: 'Leads design systems for global fintech brands.' },
  { id: 'i3', name: 'Daniel Okafor', role: 'Machine Learning Lead', img: u('photo-1472099645785-5658abf4ff4e', 400), students: '29k', rating: 4.9, bio: 'Ships applied AI products from research to production.' },
  { id: 'i4', name: 'Priya Nair', role: 'Growth Marketing Director', img: u('photo-1438761681033-6461ffad8d80', 400), students: '22k', rating: 4.7, bio: 'Scaled three startups from zero to seven-figure revenue.' }
]

const mk = (o) => ({ outcomes: ['Build real, portfolio-ready projects', 'Learn industry-standard workflows', 'Earn a certificate of completion (demo)', 'Lifetime access to updates'], ...o })

export const courses = [
  mk({ id: 'react-mastery', title: 'React Mastery: From Zero to Production', category: 'Development', instructor: 'i1', price: 49, oldPrice: 129, rating: 4.9, reviews: 3120, students: 18400, level: 'Intermediate', hours: 32, img: u('photo-1555949963-ff9fe0c870eb'), desc: 'Build fast, scalable interfaces with hooks, routing, state management and deployment.', modules: ['Thinking in components', 'State and hooks deep dive', 'Routing and data fetching', 'Performance and testing', 'Deploying to production'] }),
  mk({ id: 'fullstack-js', title: 'Full-Stack JavaScript Bootcamp', category: 'Development', instructor: 'i1', price: 59, oldPrice: 149, rating: 4.8, reviews: 2540, students: 15200, level: 'Beginner', hours: 48, img: u('photo-1461749280684-dccba630e2f6'), desc: 'Learn Node, APIs and databases and ship three complete applications.', modules: ['JavaScript foundations', 'Node and Express APIs', 'Databases and auth patterns', 'Capstone project'] }),
  mk({ id: 'python-basics', title: 'Python for Absolute Beginners', category: 'Development', instructor: 'i3', price: 29, oldPrice: 79, rating: 4.7, reviews: 4800, students: 32000, level: 'Beginner', hours: 20, img: u('photo-1515879218367-8466d910aaa4'), desc: 'Start coding with the friendliest language and automate real tasks.', modules: ['Syntax and data types', 'Functions and modules', 'Files and automation', 'Mini projects'] }),
  mk({ id: 'ui-ux-design', title: 'UI/UX Design Essentials', category: 'Design', instructor: 'i2', price: 45, oldPrice: 119, rating: 4.8, reviews: 2210, students: 12800, level: 'Beginner', hours: 26, img: u('photo-1561070791-2526d30994b5'), desc: 'Research, wireframe and prototype interfaces that people love to use.', modules: ['Design thinking', 'Wireframes and flows', 'Visual design systems', 'Prototyping and handoff'] }),
  mk({ id: 'brand-identity', title: 'Brand Identity & Visual Design', category: 'Design', instructor: 'i2', price: 39, oldPrice: 99, rating: 4.6, reviews: 980, students: 6400, level: 'Intermediate', hours: 18, img: u('photo-1558655146-9f40138edfeb'), desc: 'Craft logos, type systems and brand guidelines for real clients.', modules: ['Brand strategy', 'Logo and typography', 'Colour systems', 'Brand guidelines'] }),
  mk({ id: 'ml-practical', title: 'Practical Machine Learning with Python', category: 'Data & AI', instructor: 'i3', price: 69, oldPrice: 169, rating: 4.9, reviews: 1890, students: 9700, level: 'Advanced', hours: 40, img: u('photo-1677442136019-21780ecad995'), desc: 'Train, evaluate and deploy models that solve real business problems.', modules: ['Data preparation', 'Supervised learning', 'Neural networks', 'Model deployment'] }),
  mk({ id: 'data-analytics', title: 'Data Analytics with SQL & Dashboards', category: 'Data & AI', instructor: 'i3', price: 42, oldPrice: 109, rating: 4.7, reviews: 1650, students: 11300, level: 'Beginner', hours: 24, img: u('photo-1551288049-bebda4e38f71'), desc: 'Turn raw data into decisions with SQL, spreadsheets and BI tools.', modules: ['SQL fundamentals', 'Cleaning and joins', 'Dashboards that persuade', 'Storytelling with data'] }),
  mk({ id: 'digital-marketing', title: 'Digital Marketing Growth Playbook', category: 'Marketing', instructor: 'i4', price: 35, oldPrice: 89, rating: 4.7, reviews: 2020, students: 14100, level: 'Beginner', hours: 22, img: u('photo-1460925895917-afdab827c52f'), desc: 'SEO, content, paid ads and analytics, taught through live campaigns.', modules: ['Funnels and positioning', 'SEO and content', 'Paid acquisition', 'Analytics and retention'] }),
  mk({ id: 'startup-strategy', title: 'Startup Strategy & Product Management', category: 'Business', instructor: 'i4', price: 55, oldPrice: 139, rating: 4.8, reviews: 1320, students: 8200, level: 'Intermediate', hours: 28, img: u('photo-1519389950473-47ba0277781c'), desc: 'Validate ideas, prioritise roadmaps and lead product teams.', modules: ['Finding problems worth solving', 'MVP and validation', 'Roadmaps and metrics', 'Leading cross-functional teams'] })
]

export const testimonials = [
  { name: 'Ananya Sharma', role: 'Frontend Developer', img: u('photo-1573496359142-b8d87734a5a2', 200), text: 'The projects felt like real work. I rebuilt my portfolio during the React course and it helped me land interviews.' },
  { name: 'Rohan Verma', role: 'Data Analyst', img: u('photo-1500648767791-00dcc994a43e', 200), text: 'Short lessons and clear progress tracking kept me consistent. I finished the SQL course in three weeks.' },
  { name: 'Meera Kapoor', role: 'Product Designer', img: u('photo-1580489944761-15a19d654956', 200), text: 'Sofia explains design decisions better than anyone. The feedback checklists alone were worth it.' }
]

export const plans = [
  { id: 'free', name: 'Starter', price: 0, blurb: 'Try Skillora with no commitment', features: ['3 free sample courses', 'Progress tracking', 'Community access'] },
  { id: 'pro', name: 'Pro', price: 19, blurb: 'Everything you need to grow fast', features: ['Unlimited course library', 'Certificates of completion', 'Downloadable resources', 'Priority Q&A'], featured: true },
  { id: 'teams', name: 'Teams', price: 49, blurb: 'Upskill your whole team', features: ['Everything in Pro', 'Up to 10 seats', 'Team progress reports', 'Custom learning paths'] }
]

export const getInstructor = (id) => instructors.find((i) => i.id === id)
export const getCourse = (id) => courses.find((c) => c.id === id)
export const lessonsOf = (course) => course.modules.flatMap((m, mi) => [0, 1].map((n) => ({ key: `${mi}-${n}`, title: n === 0 ? `${m}: concepts` : `${m}: hands-on practice`, module: m, mins: 8 + ((mi * 3 + n * 5) % 10) })))
