import { Production } from '@/payload-types'
import Link from 'next/link'
import payloadConfig from '@/payload.config'
import { getPayload } from 'payload'
import { ShowCard } from '@/components/show-card'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home | Marcus Leonas Harvey',
}

export default async function HomePage() {
  const payload = await getPayload({ config: payloadConfig })
  const { docs: allProductions } = await payload.find({
    collection: 'productions',
    limit: 6,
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
        <p>
          Hello and welcome! My name Marcus, and I'm a passionate lighting programmer and designer
          with a passion for creating impactful visual experiences. I specialise in working with
          industry-standard tools such as ETC EOS and QLab, which allows me to bring creative
          visions to life through dynamic lighting and show control. On this website, you'll find a
          comprehensive showcase of my past productions.
        </p>
      </section>
      <section id="contact" className="py-2">
        <h3 className="text-xl font-semibold">Contact Me</h3>
        <p>For work, please contact me via email: marcus[at]marcusleonasharvey.co.uk</p>
        <p>
          Socials:{' '}
          <a
            href="https://instagram.com/marcusleonas"
            className="underline text-white hover:text-lime-500 duration-200"
          >
            Instagram
          </a>
          ,{' '}
          <a
            href="https://facebook.com/marcusleonas"
            className="underline text-white hover:text-lime-500 duration-200"
          >
            Facebook
          </a>
        </p>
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
