import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Publication } from '../types/publication'
import PublicationCard from '../components/PublicationCard'
import PublicationFilter from '../components/PublicationFilter'

// Full publication records are maintained here independently of the homepage.

const allPublications: Publication[] = [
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
    abstract: 'PSUID learns from independent clean and hazy image collections. It does not require geometrically aligned real hazy-clean training pairs, and retains only one NAFNet-based restoration network at inference time.',
    links: { pdf: 'https://github.com/liux520/PSUID', code: 'https://github.com/liux520/PSUID' },
  },
  {
    title: 'D2S-RSG-SSD: Dual Double-Sampling with Random Sub-Samples Generation for Self-Supervised Real Image Denoising',
    authors: 'Xiao Liu, Xiuya Shi, Yizhong Pan, Shuhang Gu, Wei Liu, Chao Ren',
    venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)',
    year: '2026',
    type: 'journal',
    showCite: true, // Set to false to hide the Cite button
    impactFactor: 20.4,
    // award: 'most',
    image: '/papers/TPAMI-2025-Xiao Liu.webp',
    abstract: 'This paper proposes a novel synthetic degradation pipeline for real-world blind image super-resolution, using mixed and probabilistic schemes to better model complex real-world degradations.',
    links: { pdf: 'https://www.sciencedirect.com/science/article/abs/pii/S095070512501682X', code: 'https://github.com/liux520/D2S-RSG-SSD' },
  },
  {
    title: 'Real-world blind image super-resolution with mixed and probabilistic scheme based synthetic degradation pipeline',
    authors: 'Xiao Liu, Xiaofeng Wang, Zhengyong Wang, Xiaohai He, Chao Ren',
    venue: 'Knowledge-Based Systems (KBS)',
    year: '2025',
    type: 'journal',
    impactFactor: 7.6,
    image: '/papers/KBS-2025-Xiao Liu.webp',
    abstract: 'This paper proposes a novel synthetic degradation pipeline for real-world blind image super-resolution, using mixed and probabilistic schemes to better model complex real-world degradations.',
    links: { pdf: 'https://www.sciencedirect.com/science/article/abs/pii/S095070512501682X' },
  },
  {
    title: 'Transformer-Style Convolutional Network for Efficient Natural and Industrial Image Superresolution',
    authors: 'Xiao Liu, Zhengyong Wang, Hong Yang, Xiaohai He, Haosong Gou, Chao Ren',
    venue: 'IEEE Transactions on Industrial Informatics (TII)',
    year: '2025',
    type: 'journal',
    impactFactor: 9.9,
    image: '/papers/TII-2025-Xiao Liu.webp',
    abstract: 'A transformer-style convolutional network that efficiently handles natural and industrial image super-resolution tasks with improved performance and reduced computational cost.',
    links: { pdf: 'https://ieeexplore.ieee.org/abstract/document/10949639', code: 'https://github.com/liux520/TSCN' },
  },
  {
    title: 'GBPG-Net: Global Background Prior-Guided Rain and Snow Image Restoration',
    authors: 'Xiao Liu, Xiaofeng Wang, Shouyi Wang, Haosong Gou, Zhengyong Wang, Chao Ren',
    venue: 'IEEE Transactions on Neural Networks and Learning Systems (TNNLS)',
    year: '2025',
    type: 'journal',
    impactFactor: 8.9,
    image: '/papers/TNNLS-2025-Xiao Liu.webp',
    abstract: 'Global Background Prior-Guided Network for effective rain and snow image restoration, leveraging global background priors to improve restoration quality.',
    links: { pdf: 'https://ieeexplore.ieee.org/abstract/document/11048715', code: 'https://github.com/liux520/GBPG-Net' },
  },
  {
    title: 'DSRIR: Dynamic spatial refinement learning for progressive all-in-one image restoration',
    authors: 'Xiaofeng Wang, Xiao Liu, Yutong Yang, Zhengyong Wang, Xiaohai He, Honggang Chen, Yi Li, Pingyu Wang',
    venue: 'Information Processing & Management (IPM)',
    year: '2025',
    type: 'journal',
    impactFactor: 6.9,
    abstract: 'Dynamic spatial refinement learning for progressive all-in-one image restoration, achieving state-of-the-art results on multiple restoration benchmarks.',
    links: { pdf: 'https://www.sciencedirect.com/science/article/pii/S0306457325003218', code: 'https://github.com/xfwang23/DSRIR' },
  },
  {
    title: 'Degradation modeling for restoration-enhanced object detection in adverse weather scenes',
    authors: 'Xiaofeng Wang, Xiao Liu, Hong Yang, Zhengyong Wang, Xiaoyue Wen, Xiaohai He',
    venue: 'IEEE Transactions on Intelligent Vehicles (TIV)',
    year: '2025',
    type: 'journal',
    impactFactor: 14.3,
    abstract: 'Degradation modeling approach for restoration-enhanced object detection in adverse weather scenes, significantly improving detection performance under challenging conditions.',
    links: { pdf: 'https://ieeexplore.ieee.org/document/10636782', code: 'https://github.com/xfwang23/RDMNet' },
  },
  {
    title: 'Efficient Parallel Multi-Scale Detail and Semantic Encoding Network for Lightweight Semantic Segmentation',
    authors: 'Xiao Liu, Xiuya Shi, Lufei Chen, Linbo Qing, Chao Ren',
    venue: 'ACM International Conference on Multimedia (ACM MM)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ACMMM-2023-Xiao Liu.webp',
    abstract: 'An efficient parallel multi-scale network for lightweight semantic segmentation, balancing accuracy and computational efficiency.',
    links: { pdf: 'https://dl.acm.org/doi/abs/10.1145/3581783.3611848', code: 'https://github.com/liux520/PMSDSEN' },
  },
  {
    title: 'Efficient Information Modulation Network for Image Super-Resolution',
    authors: 'Xiao Liu, Xiangyu Liao, Xiuya Shi, Linbo Qing, Chao Ren',
    venue: 'European Conference on Artificial Intelligence (ECAI)',
    year: '2023',
    type: 'conference',
    ccfRank: 'B',
    image: '/papers/ECAI-2023-Xiao Liu.webp',
    abstract: 'Efficient Information Modulation Network for image super-resolution, achieving competitive results with reduced parameters.',
    links: { pdf: 'https://ebooks.iospress.nl/doi/10.3233/FAIA230435', code: 'https://github.com/liux520/EIMN' },
  },
  {
    title: 'Random Sub-Samples Generation for Self-Supervised Real Image Denoising',
    authors: 'Yizhong Pan, Xiao Liu, Xiangyu Liao, Yuanzhouhan Cao, Chao Ren',
    venue: 'International Conference on Computer Vision (ICCV)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ICCV-2023-Yizhong Pan.webp',
    abstract: 'Random sub-samples generation approach for self-supervised real image denoising, achieving state-of-the-art denoising performance.',
    links: { pdf: 'https://openaccess.thecvf.com/content/ICCV2023/html/Pan_Random_Sub-Samples_Generation_for_Self-Supervised_Real_Image_Denoising_ICCV_2023_paper.html', project: 'https://github.com/p1y2z3/SDAP' },
  },
  {
    title: 'CasaPuNet: Channel Affine Self-Attention- Based Progressively Updated Network for Real Image Denoising',
    authors: 'Jie Huang, Xiao Liu, Yizhong Pan, Xiaohai He, Chao Ren',
    venue: 'IEEE Transactions on Industrial Informatics (TII)',
    year: '2023',
    type: 'journal',
    impactFactor: 9.9,
    image: '/papers/TII-2022-Jie Huang.webp',
    abstract: 'Channel Affine Self-Attention-based progressively updated network for real image denoising with superior performance.',
    links: { pdf: 'https://ieeexplore.ieee.org/document/9969152', code: 'https://github.com/chaoren88/CasaPuNet' },
  },
  {
    title: 'Unsupervised Image Denoising in Real-World Scenarios via Self-Collaboration Parallel Generative Adversarial Branches',
    authors: 'Xin Lin, Chao Ren*, Xiao Liu, Jie Huang, Yinjie Lei',
    venue: 'International Conference on Computer Vision (ICCV)',
    year: '2023',
    type: 'conference',
    ccfRank: 'A',
    image: '/papers/ICCV-2023-Xin Lin.webp',
    abstract: 'Self-collaboration parallel generative adversarial branches for unsupervised real-world image denoising.',
    links: { pdf: 'https://openaccess.thecvf.com/content/ICCV2023/html/Lin_Unsupervised_Image_Denoising_in_Real-World_Scenarios_via_Self-Collaboration_Parallel_Generative_ICCV_2023_paper.html', code: 'https://github.com/linxin0/SCPGabNet' },
  },
]

export default function PublicationsPage() {
  const journalCount = allPublications.filter(pub => pub.type === 'journal').length
  const counts = [
    { label: 'Total', value: allPublications.length },
    { label: 'Journals', value: journalCount },
    { label: 'Conferences', value: allPublications.length - journalCount },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100/70 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <header className="glass sticky top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-4 sm:py-4 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-primary-500 dark:text-slate-400">
            <ArrowLeft className="h-4 w-4" />Back to Home
          </Link>
          <h1 className="text-base font-bold text-gradient-indigo sm:text-xl">All Publications</h1>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-3 py-8 sm:px-4 sm:py-12 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-3 text-3xl font-bold text-slate-800 dark:text-slate-200 sm:mb-4 sm:text-4xl">Publications</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-lg">
            A collection of my research work published in leading journals and conferences.
            Topics include Computer Vision, Image Restoration, and Super-Resolution.
          </p>
        </div>
        <div className="mx-auto mb-8 grid max-w-2xl grid-cols-3 gap-2 sm:gap-4">
          {counts.map(item => (
            <div key={item.label} className="rounded-xl bg-white/90 p-2 text-center shadow-card dark:bg-slate-800/80 sm:p-4">
              <div className="text-xl font-bold text-slate-800 dark:text-slate-200 sm:text-2xl">{item.value}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
        <PublicationFilter entries={allPublications.map(pub => ({
          id: pub.title,
          type: pub.type,
          content: <PublicationCard publication={pub} showAbstract />,
        }))} />
      </main>
    </div>
  )
}
