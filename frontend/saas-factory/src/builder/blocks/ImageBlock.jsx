export default function ImageBlock({ src, alt, caption, rounded }) {
  return (
    <figure className="w-full">
      <img src={src} alt={alt} className={`w-full object-cover max-h-64 ${rounded ? 'rounded-xl' : ''}`} />
      {caption && <figcaption className="text-xs text-gray-400 mt-2 text-center">{caption}</figcaption>}
    </figure>
  )
}
