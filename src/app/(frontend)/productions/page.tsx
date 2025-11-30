import { ShowCard } from '@/components/show-card'
import { Production } from '@/payload-types'
import payloadConfig from '@/payload.config'
import { Metadata } from 'next'
import { getPayload } from 'payload'

export const metadata: Metadata = {
  title: 'Productions | Marcus Leonas Harvey',
}

export default async function ProductionsPage() {
  const payload = await getPayload({ config: payloadConfig })
  const { docs: allProductions } = await payload.find({
    collection: 'productions',
  })

  const now = new Date()

  const upcoming: Production[] = []
  const previous: Production[] = []

  allProductions.forEach((prod) => {
    const showDate = new Date(prod.showDate)
    if (showDate >= now) {
      upcoming.push(prod)
    } else {
      previous.push(prod)
    }
  })

  upcoming.sort((a, b) => new Date(a.showDate).getTime() - new Date(b.showDate).getTime())
  previous.sort((a, b) => new Date(b.showDate).getTime() - new Date(a.showDate).getTime())

  return (
    <>
      <section>
        <h1 className="text-3xl font-semibold">All Productions</h1>
      </section>
      <section className="pt-4">
        <h3 className="text-xl font-semibold text-white">Upcoming Productions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
          {upcoming.length === 0 ? (
            <p className="text-white">No upcoming productions</p>
          ) : (
            upcoming.map((prod) => <ShowCard prod={prod} key={prod.id} />)
          )}
        </div>
      </section>
      <section className="pt-4">
        <h3 className="text-xl font-semibold text-white">Past Productions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
          {previous.length === 0 ? (
            <p className="text-white">No previous productions</p>
          ) : (
            previous.map((prod) => <ShowCard prod={prod} key={prod.id} />)
          )}
        </div>
      </section>
    </>
  )
}
