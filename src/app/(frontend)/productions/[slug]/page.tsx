import { BackButton } from '@/components/back-button'
import SingleImageLightbox from '@/components/lightbox'
import payloadConfig from '@/payload.config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

export default async function ProductionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const payload = await getPayload({ config: payloadConfig })

  const production = await payload.find({
    collection: 'productions',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  if (!production.docs.length) {
    notFound()
  }

  const doc = production.docs[0]

  if (typeof doc.featuredImage === 'number') {
    notFound()
  }

  return (
    <article className="mx-auto max-md:px-4">
      <BackButton className="underline cursor-pointer hover:text-lime-500 duration-200">
        &lt; Back
      </BackButton>
      {doc.featuredImage.url && (
        <img src={doc.featuredImage.url} alt={doc.featuredImage.alt} className="pb-4 pt-2" />
      )}
      <div>
        <h1 className="text-4xl font-semibold text-white">{doc.title}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 text-white gap-2 pt-2">
          <div className="wrap-break-word">
            <h3 className="font-semibold text-lg">Role</h3>
            <p>{doc.role}</p>
          </div>
          <div className="wrap-break-word">
            <h3 className="font-semibold text-lg">Director</h3>
            <p>{doc.director}</p>
          </div>
          <div className="wrap-break-word">
            <h3 className="font-semibold text-lg">Venue</h3>
            <p>{doc.venue}</p>
          </div>
        </div>
      </div>
      <div className="prose prose-neutral prose-invert max-w-none prose-a:hover:text-lime-500 prose-a:duration-200">
        {doc.content && <RichText data={doc.content} />}
      </div>
      {Array.isArray(doc.gallery) && doc.gallery.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-white pb-2">Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {doc.gallery.map((img, idx) =>
              typeof img.image !== 'number' ? (
                <span key={idx} className="relative group block cursor-pointer">
                  <SingleImageLightbox
                    src={img.image.url ?? ''}
                    alt={img.image.alt}
                    trigger={
                      <>
                        <img
                          src={img.image.url ?? ''}
                          alt={img.image.alt}
                          className="w-full h-auto aspect-video object-cover"
                        />
                        <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-lg font-semibold pointer-events-none"></span>
                      </>
                    }
                  />
                </span>
              ) : (
                <p>is a number</p>
              ),
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export async function generateMetadata({
  params,
  parent,
}: {
  params: Promise<{ slug: string }>
  parent: ResolvingMetadata
}) {
  const { slug } = await params
  const payload = await getPayload({ config: payloadConfig })
  const production = await payload.find({
    collection: 'productions',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  if (!production.docs.length) {
    return notFound()
  }

  const post = production.docs[0]

  if (typeof post.meta?.image === 'number') {
    return notFound()
  }

  return {
    title: post.meta?.title || post.title,
    description: post.meta?.description || '',
    openGraph: {
      title: post.meta?.title || post.title,
      description: post.meta?.description,
      images: post.meta?.image ? [post.meta.image.url] : undefined,
    },
  }
}
