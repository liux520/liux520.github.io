export function imageVariantPath(src: string, width: number) {
  if (!/^\/(papers|background|avatar)\/[^/]+\.webp$/i.test(src) || /[\\?#%\u0000]/.test(src)) {
    throw new Error(`Expected an unencoded original WebP root path: ${src}`)
  }
  if (!Number.isInteger(width) || width <= 0) throw new Error(`Invalid width: ${width}`)
  return encodeURI(src.replace(/\.webp$/i, `-w${width}.webp`))
}
