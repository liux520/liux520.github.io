import type { ImgHTMLAttributes } from 'react'
import { imageVariantPath } from '../lib/images'

type ImageKind = 'paper' | 'hero' | 'avatar'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'sizes' | 'width' | 'height'> & {
  src: string
  alt: string
  kind?: ImageKind
  priority?: boolean
}

const profiles: Record<ImageKind, {
  fallback: number
  sources: Array<{ media: string; width: number }>
}> = {
  paper: {
    fallback: 320,
    sources: [
      { media: '(max-width: 639px)', width: 640 },
      { media: '(min-resolution: 2dppx)', width: 640 },
    ],
  },
  hero: {
    fallback: 640,  // 1280
    sources: [
      { media: '(max-width: 767px)', width: 320 },  // 640
      // { media: '(min-width: 1280px)', width: 1920 },  // 1920
    ],
  },
  avatar: {
    fallback: 160,
    sources: [{ media: '(min-resolution: 2dppx)', width: 320 }],
  },
}

export default function ResponsiveImage({
  src,
  alt,
  kind = 'paper',
  priority = false,
  loading,
  fetchPriority,
  decoding = 'async',
  ...rest
}: Props) {
  const profile = profiles[kind]
  // React 18.3 原生 img 使用小写属性，避免未知驼峰属性警告。
  const priorityAttribute = {
    fetchpriority: priority ? 'high' : (fetchPriority ?? 'auto'),
  }

  return (
    <picture>
      {profile.sources.map(source => (
        <source key={source.media} media={source.media}
          srcSet={imageVariantPath(src, source.width)} />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...rest}
        {...priorityAttribute}
        src={imageVariantPath(src, profile.fallback)}
        alt={alt}
        loading={priority ? 'eager' : (loading ?? 'lazy')}
        decoding={decoding}
      />
    </picture>
  )
}
