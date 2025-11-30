import { Production } from '@/payload-types'
import Link from 'next/link'

export function ShowCard({ prod }: { prod: Production }) {
  return (
    <div>
      <Link
        href={`/productions/${prod.slug}`}
        className="group block overflow-hidden bg-neutral-900 hover:shadow-lg transition-shadow"
      >
        {typeof prod.featuredImage !== 'number' && prod.featuredImage?.url ? (
          <div className="relative">
            <img
              src={prod.featuredImage.url}
              alt={prod.featuredImage.alt ?? prod.title}
              className="w-full h-44 object-cover"
            />
            <span
              className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              aria-hidden="true"
            ></span>
          </div>
        ) : (
          <div className="w-full h-44 bg-neutral-800 flex items-center justify-center text-white">
            No image
          </div>
        )}
        <div className="text-white pt-1">
          <h4 className="font-semibold text-lg">{prod.title}</h4>
          <div className="inline-flex gap-1 text-sm">
            {prod.role} -{' '}
            {new Date(prod.showDate).toLocaleString('en-GB', {
              month: 'long',
              year: 'numeric',
            })}
          </div>
        </div>
      </Link>
    </div>
  )
}
