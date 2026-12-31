import { ArrowRight, BadgePercent, Handshake, PhoneCall, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JobList } from "@/components/job-list";
import { TradeIcon } from "@/components/trade-icon";
import { FreeWorkers, HeroSearch } from "@/components/worker-list";
import { trades, type TradeId } from "@/content/trades";

const heroPhotos: { trade: TradeId; alt: string }[] = [
  { trade: "plumbing", alt: "A plumber tightening a pipe under a sink" },
  { trade: "carpentry", alt: "A carpenter planing a plank" },
  { trade: "cleaning", alt: "A cleaner wiping a kitchen counter" },
  { trade: "electrical", alt: "An electrician wiring a wall socket" },
];

const steps = [
  { icon: Search, title: "Find a worker", body: "Choose the work and your city." },
  { icon: PhoneCall, title: "Call them", body: "Talk about the job and agree on the price." },
  { icon: Handshake, title: "Pay them directly", body: "Pay when the work is done. Sajharo takes no cut." },
];

export default function Home() {
  return (
    <>
      <section className="dark hero-band">
        <div className="wrap hero">
          <div>
            <h1>
              Find a worker near you. <span>Call them directly.</span>
            </h1>
            <p className="lead">Plumbers, masons, painters and helpers in your city, with their own daily rate and phone number.</p>
            <HeroSearch />
            <p className="promise">
              <BadgePercent size={20} aria-hidden="true" />
              Free to use, with no commission and no company in between.
            </p>
          </div>
          <ul className="mosaic">
            {heroPhotos.map(({ trade, alt }) => (
              <li key={trade}>
                <Image src={`/photos/${trade}.jpg`} alt={alt} fill sizes="(max-width: 860px) 45vw, 280px" priority />
                <span>
                  <TradeIcon trade={trade} size={16} />
                  {trades.find((item) => item.id === trade)?.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2 className="sr-only">Choose the work you need</h2>
          <ul className="tiles">
            {trades.map((trade) => (
              <li key={trade.id}>
                <Link href={`/workers?trade=${trade.id}&city=Kathmandu`}>
                  <span className="tile-icon">
                    <TradeIcon trade={trade.id} size={24} />
                  </span>
                  <strong>{trade.name}</strong>
                  <span lang="ne">{trade.nepali}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap band">
          <div className="heading">
            <div>
              <h2>Free for work in Kathmandu</h2>
              <p className="muted">They set their own daily rate.</p>
            </div>
            <Link href="/workers" className="button quiet small">
              See everyone
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <FreeWorkers />
        </div>
      </section>

      <section>
        <div className="wrap band">
          <div className="heading">
            <div>
              <h2>Jobs looking for people</h2>
              <p className="muted">List yourself once, then ask for any job. The customer picks and calls.</p>
            </div>
            <Link href="/jobs" className="button quiet small">
              See all jobs
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <JobList limit={3} />
        </div>
      </section>

      <section className="dark">
        <div className="wrap band">
          <h2>How Sajharo works</h2>
          <ol className="steps">
            {steps.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <span className="tile-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap band offers">
          <div className="offer">
            <span className="offer-photo">
              <Image src="/photos/shifting.jpg" alt="" fill sizes="(max-width: 860px) 52vw, 310px" />
            </span>
            <div>
              <h2>Need a full crew?</h2>
              <p>Say how many people you need and when. Workers who want the job tell you.</p>
              <Link href="/post-a-job" className="button">
                Post a job
              </Link>
            </div>
          </div>
          <div className="offer">
            <span className="offer-photo">
              <Image src="/photos/painting.jpg" alt="" fill sizes="(max-width: 860px) 52vw, 310px" />
            </span>
            <div>
              <h2>Looking for work?</h2>
              <p>Add your name, trade, daily rate and phone number. Customers call you.</p>
              <Link href="/list-yourself" className="button">
                List yourself free
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
