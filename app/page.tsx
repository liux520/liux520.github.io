import type { Publication } from './types/publication'
import { Award, BookOpen, Calendar, ChevronDown, ExternalLink, GraduationCap, Github, Mail, MapPin, Newspaper, Twitter, User, Users } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroCarousel from './components/HeroCarousel'
import ResponsiveImage from './components/ResponsiveImage'
import PublicationCard from './components/PublicationCard'
import PublicationFilter from './components/PublicationFilter'
import VisitCounter from './components/VisitCounter'

// Homepage selections are maintained here independently of the detail pages.

const socialLinks = [
  { icon: Github, href: 'https://github.com/liux520', label: 'GitHub', color: 'hover:bg-gray-800' },
  { icon: GraduationCap, href: 'https://scholar.google.com/citations?user=p6UJEDkAAAAJ&hl=zh-CN', label: 'Google Scholar', color: 'hover:bg-blue-600' },
  { icon: Twitter, href: 'https://x.com/yourusername', label: 'X (Twitter)', color: 'hover:bg-black' },
  { icon: Mail, href: 'mailto:liuxmail1220@gmail.com', label: 'Email', color: 'hover:bg-primary-500' },
]

const navLinksConfig = {
  news: { enabled: false },        // View all news -> /news
  publications: { enabled: true }, // View All Publications -> /publications
  honors: { enabled: true },      // View More Honors & Awards -> /honors
  service: { enabled: false },    // View More Academic Service & Communications -> /service
} as const

const news = [
  {
    date: 'October 2026',
    title: 'Paper accepted at TMM',
    description: 'Our research on Unpaired Image Dehazing has been accepted at TMM.',
    type: 'publication',
  },{
    date: 'February 2026',
    title: 'Paper accepted at TPAMI',
    description: 'Our research on Self-Supervised Image Denoising has been accepted at TPAMI.',
    type: 'publication',
  },
  {
    date: 'June 2025',
    title: 'Paper accepted at TNNLS',
    description: 'Our research on Image Restoration has been accepted at TNNLS.',
    type: 'publication',
  },
  {
    date: 'March 2025',
    title: 'Paper accepted at TII',
    description: 'Our research on Image Super-Resolution has been accepted at TII.',
    type: 'publication',
  },
  {
    date: 'July 2023',
    title: 'Paper accepted at ACMMM 2023',
    description: 'Our research on Semantic Segmentation has been accepted at ACMMM 2023.',
    type: 'publication',
  },
  {
    date: 'July 2023',
    title: 'Paper accepted at ECAI 2023',
    description: 'Our research on Image Super-Resolution has been accepted at ECAI 2023.',
    type: 'publication',
  },
  {
    date: 'July 2023',
    title: 'Two Papers accepted at ICCV 2023',
    description: 'Our researches on Un-/Self-Supervised Image Denoising have been accepted at ICCV 2023.',
    type: 'publication',
  }
  // {
  //   date: 'December 2024',
  //   title: 'Invited talk at AI Research Symposium',
  //   description: 'Delivered an invited presentation on recent advances in neural architecture design.',
  //   type: 'talk',
  // },
  // {
  //   date: 'November 2024',
  //   title: 'Best Paper Award at NeurIPS Workshop',
  //   description: 'Received the Best Paper Award for our work on efficient transformer architectures.',
  //   type: 'award',
  // },
  // {
  //   date: 'October 2024',
  //   title: 'New research grant awarded',
  //   description: 'Secured funding for research on interpretable machine learning systems.',
  //   type: 'publication',
  // },
  // {
  //   date: 'October 2024',
  //   title: 'New research grant awarded',
  //   description: 'Secured funding for research on interpretable machine learning systems.',
  //   type: 'talk',
  // },
  // {
  //   date: 'October 2024',
  //   title: 'New research grant awarded',
  //   description: 'Secured funding for research on interpretable machine learning systems.',
  //   type: 'grant',
  // }
]

const publications: Publication[] = [
    {
    title: 'Progressive Supervision with Disentangled Learning and Density-Aware for Image Dehazing from Unpaired Clean and Hazy Images',
    authors: 'Xiao Liu, Xiaofeng Wang, Chao Ren',
    venue: 'IEEE Transactions on Multimedia (TMM)',
    year: '2026',
    type: 'journal',
    showCite: true, // Set to false to hide the Cite button
    impactFactor: 9.9,
    // award: 'most',
    image: '/papers/TMM-2026-Xiao Liu.webp',
    links: { pdf: 'https://github.com/liux520/PSUID', code: 'https://github.com/liux520/PSUID' },
  },
  {
    title: 'D2S-RSG-SSD: Dual Double-Sampling with Random Sub-Samples Generation for Self-Supervised Real Image Denoising',
    authors: 'Xiao Liu, Xiuya Shi, Yizhong Pan, Shuhang Gu, Wei Liu, Chao Ren',
    venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)',
    year: '2025',
    type: 'journal',
    showCite: true, // Set to false to hide the Cite button
    impactFactor: 20.0,
    // award: 'most',
    image: '/papers/TPAMI-2025-Xiao Liu.webp',
    links: { pdf: 'https://www.sciencedirect.com/science/article/abs/pii/S095070512501682X', code: 'https://github.com/liux520/D2S-RSG-SSD' },
  },
  {
    title: 'Real-world blind image super-resolution with mixed and probabilistic scheme based synthetic degradation pipeline',
    authors: 'Xiao Liu, Xiaofeng Wang, Zhengyong Wang, Xiaohai He, Chao Ren',
    venue: 'Knowledge-Based Systems (KBS)',
    year: '2024',
    type: 'journal',
    impactFactor: 7.6,
    // award: 'most',
    image: '/papers/KBS-2025-Xiao Liu.webp',
    links: { pdf: 'https://www.sciencedirect.com/science/article/abs/pii/S095070512501682X' },
  },
  {
    title: 'Transformer-Style Convolutional Network for Efficient Natural and Industrial Image Superresolution',
    authors: 'Xiao Liu, Zhengyong Wang, Hong Yang, Xiaohai He, Haosong Gou, Chao Ren',
    venue: 'IEEE Transactions on Industrial Informatics (TII)',
    year: '2024',
    type: 'journal',
    impactFactor: 9.9,
    image: '/papers/TII-2025-Xiao Liu.webp', // Add your paper thumbnail image
    links: { pdf: 'https://ieeexplore.ieee.org/abstract/document/10949639', code: 'https://github.com/liux520/TSCN' },
  },
  {
    title: 'GBPG-Net: Global Background Prior-Guided Rain and Snow Image Restoration',
    authors: 'Xiao Liu, Xiaofeng Wang, Shouyi Wang, Haosong Gou, Zhengyong Wang, Chao Ren',
    venue: 'IEEE Transactions on Neural Networks and Learning Systems (TNNLS)',
    year: '2024',
    type: 'journal',
    impactFactor: 8.9,
    image: '/papers/TNNLS-2025-Xiao Liu.webp', // Add your paper thumbnail image
    links: { pdf: 'https://ieeexplore.ieee.org/abstract/document/11048715', code: 'https://github.com/liux520/GBPGNet' },
  },
  {
    title: 'DSRIR: Dynamic spatial refinement learning for progressive all-in-one image restoration',
    authors: 'Xiaofeng Wang, Xiao Liu, Yutong Yang, Zhengyong Wang, Xiaohai He, Honggang Chen, Yi Li, Pingyu Wang',
    venue: 'Information Processing & Management (IPM)',
    year: '2024',
    type: 'journal',
    impactFactor: 6.9,
    links: { pdf: 'https://www.sciencedirect.com/science/article/pii/S0306457325003218', code: 'https://github.com/xfwang23/DSRIR' },
  },
  {
    title: 'Degradation modeling for restoration-enhanced object detection in adverse weather scenes',
    authors: 'Xiaofeng Wang, Xiao Liu, Hong Yang, Zhengyong Wang, Xiaoyue Wen, Xiaohai He',
    venue: 'IEEE Transactions on Intelligent Vehicles (TIV)',
    year: '2024',
    type: 'journal',
    impactFactor: 14.3,
    links: { pdf: 'https://ieeexplore.ieee.org/document/10636782', code: 'https://github.com/xfwang23/RDMNet' },
  },
  {
    title: 'Efficient Parallel Multi-Scale Detail and Semantic Encoding Network for Lightweight Semantic Segmentation',
    authors: 'Xiao Liu, Xiuya Shi, Lufei Chen, Linbo Qing, Chao Ren',
    venue: 'ACM International Conference on Multimedia (ACMMM)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ACMMM-2023-Xiao Liu.webp', // Add your paper thumbnail image
    links: { pdf: 'https://dl.acm.org/doi/abs/10.1145/3581783.3611848', code: 'https://github.com/liux520/PMSDSEN' },
  },
  {
    title: 'Efficient Information Modulation Network for Image Super-Resolution',
    authors: 'Xiao Liu, Xiangyu Liao, Xiuya Shi, Linbo Qing, Chao Ren',
    venue: 'European Conference on Artificial Intelligence (ECAI)',
    year: '2023',
    type: 'conference',
    ccfRank: 'B',
    image: '/papers/ECAI-2023-Xiao Liu.webp', // Add your paper thumbnail image
    links: { pdf: 'https://ebooks.iospress.nl/doi/10.3233/FAIA230435', code: 'https://github.com/liux520/EIMN' },
  },
  {
    title: 'Random Sub-Samples Generation for Self-Supervised Real Image Denoising',
    authors: 'Yizhong Pan, Xiao Liu, Xiangyu Liao, Yuanzhouhan Cao, Chao Ren',
    venue: 'International Conference on Computer Vision (ICCV)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ICCV-2023-Yizhong Pan.webp', // Add your paper thumbnail image
    links: { pdf: 'https://openaccess.thecvf.com/content/ICCV2023/html/Pan_Random_Sub-Samples_Generation_for_Self-Supervised_Real_Image_Denoising_ICCV_2023_paper.html', code: 'https://github.com/p1y2z3/SDAP'},
  },
  {
    title: 'CasaPuNet: Channel Affine Self-Attention- Based Progressively Updated Network for Real Image Denoising',
    authors: 'Jie Huang, Xiao Liu, Yizhong Pan, Xiaohai He, Chao Ren',
    venue: 'IEEE Transactions on Industrial Informatics (TII)',
    year: '2023',
    type: 'journal',
    impactFactor: 9.9,
    image: '/papers/TII-2022-Jie Huang.webp', // Add your paper thumbnail image
    links: { pdf: 'https://ieeexplore.ieee.org/document/9969152', code: 'https://github.com/chaoren88/CasaPuNet' },
  },
  {
    title: 'Unsupervised Image Denoising in Real-World Scenarios via Self-Collaboration Parallel Generative Adversarial Branches',
    authors: 'Xin Lin, Chao Ren*, Xiao Liu, Jie Huang, Yinjie Lei',
    venue: 'International Conference on Computer Vision (ICCV)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ICCV-2023-Xin Lin.webp', // Add your paper thumbnail image
    links: { pdf: 'https://openaccess.thecvf.com/content/ICCV2023/html/Lin_Unsupervised_Image_Denoising_in_Real-World_Scenarios_via_Self-Collaboration_Parallel_Generative_ICCV_2023_paper.html', code: 'https://github.com/linxin0/SCPGabNet' },
  },
]

const honors = [
  {
    title: 'National Scholarship',
    organization: 'Ministry of Education of China',
    year: '2026',
    category: 'award' as const,
  },{
    title: 'Outstanding Graduate Student',
    organization: 'Sichuan University',
    year: '2026',
    category: 'award' as const,
  },
  {
    title: 'Sichuan University Academic Star',
    organization: 'Sichuan University',
    year: '2025',
    category: 'award' as const,
  },
  {
    title: 'Yanbao Scholarship',
    organization: 'Baofeng Group Co., Ltd.',
    year: '2025',
    category: 'award' as const,
  },
  {
    title: 'Outstanding Graduate Student',
    organization: 'Sichuan University',
    year: '2024',
    category: 'award' as const,
  },
  {
    title: 'Outstanding Graduate Thesis',
    organization: 'Sichuan University',
    year: '2024',
    // description: 'Awarded for outstanding master\'s thesis in Electronic Science and Technology.',
    category: 'award' as const,
  },
  {
    title: 'Xiaomi Scholarship',
    organization: 'Xiaomi Technology Co., Ltd.',
    year: '2024',
    category: 'award' as const,
  },
  {
    title: 'First Prize in the ICDT HUAWEI Terminal New Display Technology Competition',
    organization: 'ICDT and HUAWEI',
    year: '2023',
    description: 'First Prize in the Mobile Display Enhancement Track.',
    category: 'award' as const,
  },
]

const education = [
  {
    degree: 'Ph.D. in Information and Communication Engineering',
    institution: 'Sichuan University',
    location: 'Chengdu, China',
    period: '2024 - 2028',
    advisor: 'Prof. Chao Ren',
    // thesis: 'Title of Doctoral Dissertation',
    description: 'Research focused on Computer Vision, Image Super-Resolution, and Its Applications',
  },
  {
    degree: 'M.S. in Electronic Science and Technology',
    institution: 'Sichuan University',
    location: 'Chengdu, China',
    period: '2021 - 2024',
    advisor: 'Prof. Zhengyong Wang and Prof. Chao Ren',
    thesis: 'Research on Super-Resolution and Semantic Segmentation for Real-World Degraded Images',
    description: 'Graduated with Outstanding Graduates and Outstanding Theses. Specialized in Computer Vision, Image Restoration, and Visual Understanding.',
  },
  {
    degree: 'B.S. in Electronic Science and Technology',
    institution: 'Chengdu University of Information Technology',
    location: 'Chengdu, China',
    period: '2017 - 2021',
    thesis: 'Study on the Magnetic Near-Neighbor Effect in Pt/YIG',
    description: 'Graduated with Outstanding Graduate. Focus on First Principles and Spintronics. ',
  },
]

const communications = [
  {
    role: 'Conference Reviewer',
    venue: 'CVPR, ACMMM, PRCV',
    description: 'Reviewed submissions for top-tier deep learning journals and conferences.',
  },
  {
    role: 'Journal Reviewer',
    venue: 'Scientific Reports, Neurcomputing, Visual Intelligence, Computer Vision and Image Understanding, Neurcomputing, Visual Intelligence, Scientific Reports, Neurcomputing, Visual Intelligence',
    description: 'Reviewed submissions for top-tier deep learning journals and conferences.',
  },
  // {
  //   role: 'Program Committee Member',
  //   venue: 'NeurIPS 2024, ICML 2024',
  //   description: 'Reviewed submissions for top-tier machine learning conferences.',
  // },
  // {
  //   role: 'Guest Editor',
  //   venue: 'Special Issue on Interpretable AI',
  //   journal: 'Journal of Machine Learning Research',
  //   description: 'Organizing special issue on interpretability in machine learning.',
  // },
  // {
  //   role: 'Invited Speaker',
  //   venue: 'AI Research Seminar Series',
  //   institution: 'Multiple Institutions',
  //   description: 'Delivered talks at various universities and research labs.',
  // },
  // {
  //   role: 'Conference Co-organizer',
  //   venue: 'Workshop on Robust AI',
  //   conference: 'NeurIPS 2023',
  //   description: 'Co-organized workshop focusing on robustness in AI systems.',
  // },
]

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 py-28">
      <HeroCarousel />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-primary-500/20 via-primary-400/10 to-accent-500/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="relative mx-auto mb-4 h-24 w-24 sm:mb-6 sm:h-32 sm:w-32 lg:mb-8 lg:h-40 lg:w-40">
          <div aria-hidden="true" className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600" />
          <div className="absolute inset-2 overflow-hidden rounded-full bg-slate-200 shadow-xl">
            <ResponsiveImage
              src="/avatar/my-66.webp"
              alt="Xiao Liu"
              priority
              kind="avatar"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:mb-4 sm:text-4xl lg:text-5xl">
          Xiao Liu
        </h1>
        <p className="mb-2 text-sm font-medium tracking-wide text-slate-200 sm:text-base">
          Computer Vision Learner and Researcher
        </p>
        <p className="mb-6 text-xs tracking-wide text-slate-300 sm:mb-8 sm:text-sm lg:mb-10">
          Sichuan University <span className="mx-2 text-slate-500">|</span> PhD
        </p>
        <div className="relative inline-flex items-center gap-3 sm:gap-5">
          {socialLinks.map((social, index) => (
            <div key={social.label} className="group relative">
              <a href={social.href} target="_blank" rel="noopener noreferrer"
                aria-label={social.label}
                aria-describedby={`hero-social-link-${index}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300">
                <social.icon className="h-5 w-5" />
              </a>
              <span id={`hero-social-link-${index}`} role="tooltip"
                className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[min(28rem,calc(100vw-12.5rem))] -translate-x-1/2 whitespace-normal break-all rounded-lg bg-slate-900 px-3 py-2 text-center text-xs leading-5 text-white shadow-lg group-hover:block group-focus-within:block sm:max-w-[min(28rem,calc(100vw-14rem))]">
                {social.href}
              </span>
            </div>
          ))}
        </div>
      </div>
      <a href="#profile" className="absolute bottom-8 left-8 z-20 hidden flex-col items-center gap-2 text-white/50 sm:flex">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </a>
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-32 w-32 border-l border-t border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 border-b border-r border-white/10" />
    </section>
  )
}

function Profile() {
  return (
    <section id="profile" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
              <User className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-indigo">About Me</h2>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-8 shadow-card border border-slate-200/50 dark:border-slate-700/40 hover:shadow-card-lg transition-all duration-400 ease-premium">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-justify">
              Hi, I am Xiao Liu, a Ph.D. candidate at Sichuan University. My research lies in artificial intelligence and computer vision, with a focus on real-world image restoration and enhancement.
              My work centers on addressing fundamental challenges in complex degradation modeling, efficient neural architecture design, and high-quality image reconstruction under low-compute constraints. I aim to develop unified frameworks that bridge theoretical modeling and practical deployment, with particular emphasis on real-scene image enhancement and lightweight vision systems.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-justify">
              I have published six first-author papers in leading international journals and conferences, including IEEE Transactions on Pattern Analysis and Machine Intelligence, IEEE Transactions on Neural Networks and Learning Systems, IEEE Transactions on Industrial Informatics, and Knowledge-Based Systems, as well as ACM Multimedia (CCF-A) and the European Conference on Artificial Intelligence (CCF-B).
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
              For more details, please refer to my <a href="/resume/Xiao Liu-Sichuan University-Resume-2026.pdf" className="text-primary-600 hover:text-primary-700 underline underline-offset-2">CV</a>.
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">
                Research Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  'Artificial Intelligence',
                  'Computer Vision',
                  'Self-Supervised Learning',
                  'Un-Supervised Learning',
                  'AI for Healthcare',
                  'Low-level Vision Tasks',
                  'Visual Perception and Understanding',
                  'VLM'
                ].map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700/70 transition-colors duration-300 hover:border-primary-300 dark:hover:border-primary-700"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skills - Temporarily Commented Out */}
        {/* <div
          className="mt-12"
        >
          <h3 className="text-2xl font-bold mb-6 text-gradient">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category} className="glass rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <skillGroup.icon className="w-6 h-6 text-primary-500" />
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {skillGroup.category}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  )
}

function News() {
  const getTypeStyles = (type: string) => {
    const styles = {
      publication: 'from-primary-500 to-primary-600',
      talk: 'from-primary-400 to-accent-500',
      award: 'from-award-500 to-award-600',
      grant: 'from-success-500 to-success-600',
    }
    return styles[type as keyof typeof styles] || 'from-slate-500 to-slate-600'
  }

  return (
    <section id="news" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary-50/30 dark:to-slate-900/30">
      <div className="max-w-5xl mx-auto">
        <div
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-indigo">Latest News</h2>
          </div>

          {/* Scrollable news container */}
          <div className="max-h-[400px] sm:max-h-[400px] overflow-y-auto pr-2 space-y-3 sm:space-y-4 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
            {news.map((item, index) => (
              <div
                key={index}
                className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-xl p-3 sm:p-4 shadow-card hover:shadow-card-lg transition-all duration-400 ease-premium relative overflow-hidden group"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${getTypeStyles(item.type)}`} />
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className={`flex-shrink-0 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-gradient-to-br ${getTypeStyles(item.type)} text-white text-[10px] sm:text-xs font-semibold`}>
                    <span className="hidden sm:inline">{item.date}</span>
                    <span className="inline sm:hidden">
                      {item.date.split(' ')[0]?.substring(0, 3)} {item.date.split(' ')[1]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 mb-1 group-hover:text-primary-500 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-6 sm:mt-8 text-center"
          >
            {navLinksConfig.news.enabled ? (
              <a
                href="/news"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-sm sm:text-base"
              >
                <Newspaper className="w-4 h-4 sm:w-5 sm:h-5" />
                View all news
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-slate-500 dark:text-slate-400 rounded-full font-medium cursor-not-allowed opacity-60 text-sm sm:text-base"
              >
                <Newspaper className="w-4 h-4 sm:w-5 sm:h-5" />
                View all news
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Honors() {
  const categoryConfig = {
    award: {
      label: 'Award',
      bgGradient: 'from-award-400 to-award-500',
      bgLight: 'bg-award-50 dark:bg-award-950/40',
      textLight: 'text-award-600 dark:text-award-400',
      borderLight: 'border-award-200 dark:border-award-800/30',
    },
    grant: {
      label: 'Grant',
      bgGradient: 'from-success-400 to-success-500',
      bgLight: 'bg-success-50 dark:bg-success-950/40',
      textLight: 'text-success-600 dark:text-success-400',
      borderLight: 'border-success-200 dark:border-success-800/30',
    },
    service: {
      label: 'Service',
      bgGradient: 'from-slate-500 to-slate-600',
      bgLight: 'bg-slate-100 dark:bg-slate-900/70',
      textLight: 'text-slate-600 dark:text-slate-300',
      borderLight: 'border-slate-200 dark:border-slate-800',
    },
  }

  return (
    <section id="honors" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-slate-100/70 dark:to-slate-900/30">
      <div className="max-w-5xl mx-auto">
        <div
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-indigo">Honors & Awards</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {honors.map((honor, index) => {
              const config = categoryConfig[honor.category || 'award']
              return (
                <div
                  key={index}
                  className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-card hover:shadow-card-lg transition-all duration-400 ease-premium"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${config.bgGradient} flex items-center justify-center shadow-md`}>
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 ${config.bgLight} ${config.textLight} text-xs font-semibold rounded-md border ${config.borderLight}`}>
                          {config.label}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {honor.title}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-2">
                        {honor.organization}
                      </p>
                      <p className="text-slate-500 dark:text-slate-500 text-sm flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4" />
                        {honor.year}
                      </p>
                      {honor.description && (
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {honor.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div
            className="mt-8 text-center"
          >
            {navLinksConfig.honors.enabled ? (
              <a
                href="/honors"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-award-500 to-award-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-400 ease-premium"
              >
                <Award className="w-5 h-5" />
                View More Honors & Awards
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-slate-500 dark:text-slate-400 rounded-full font-medium cursor-not-allowed opacity-60"
              >
                <Award className="w-5 h-5" />
                View More Honors & Awards
                <ExternalLink className="w-4 h-4" />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Communications() {
  return (
    <section id="communications" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary-50/30 dark:to-slate-900/30">
      <div className="max-w-5xl mx-auto">
        <div
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-indigo">Academic Service & Communications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {communications.map((comm, index) => (
              <div
                key={index}
                className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-card hover:shadow-card-lg transition-all duration-400 ease-premium"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-sm">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
                      {comm.role}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-1">
                      {comm.venue}
                    </p>
                    {comm.description && (
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        {comm.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-8 text-center"
          >
            {navLinksConfig.service.enabled ? (
              <a
                href="/service"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Users className="w-5 h-5" />
                View More Academic Service & Communications
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-slate-500 dark:text-slate-400 rounded-full font-medium cursor-not-allowed opacity-60"
              >
                <Users className="w-5 h-5" />
                View More Academic Service & Communications
                <ExternalLink className="w-4 h-4" />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-indigo">Education</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-400 to-primary-600 hidden sm:block" />

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-0 sm:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 border-4 border-white dark:border-slate-900 shadow-lg hidden sm:block" />

                  <div className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-card hover:shadow-card-lg transition-all duration-400 ease-premium">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-semibold">
                        {edu.period}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 text-sm flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                      {edu.degree}
                    </h3>

                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                      {edu.institution}
                    </p>

                    {edu.advisor && (
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                        <span className="font-medium">Advisor:</span> {edu.advisor}
                      </p>
                    )}

                    {/* Thesis field - uncomment when needed */}
                    {edu.thesis && (
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
                        <span className="font-medium">Thesis:</span> {edu.thesis}
                      </p>
                    )}

                    <p className="text-slate-500 dark:text-slate-500 text-sm">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Publications() {
  return (
    <section id="publications" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-md">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gradient-indigo sm:text-4xl">Publications</h2>
        </div>
        <PublicationFilter entries={publications.map(pub => ({
          id: pub.title,
          type: pub.type,
          content: <PublicationCard publication={pub} />,
        }))} />
        <div className="mt-8 text-center">
          {navLinksConfig.publications.enabled ? (
            <a href="/publications/" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-3 font-medium text-white shadow-lg transition-shadow hover:shadow-xl">
              <BookOpen className="h-5 w-5" />View All Publications<ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-slate-300 px-8 py-3 text-slate-500 opacity-60">
              <BookOpen className="h-5 w-5" />View All Publications<ExternalLink className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary-950 via-slate-950 to-primary-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="mb-2 text-2xl font-bold text-white">Xiao Liu</h3>
            <p className="text-slate-400">PhD, Sichuan University</p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map(social => (
              <a key={social.label} href={social.href} aria-label={social.label}
                target="_blank" rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/50 text-slate-400 transition-colors hover:bg-primary-500 hover:text-white">
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <div className="flex flex-col items-center gap-2 leading-relaxed">
            <p className="m-0">&copy; {new Date().getFullYear()} Xiao Liu. All rights reserved.</p>
            <VisitCounter />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Profile />
      <News />
      <Publications />
      <Honors />
      <Communications />
      <Education />
      <Footer />
    </main>
  )
}
