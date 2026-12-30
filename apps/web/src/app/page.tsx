import Link from "next/link";
import { CrewScene, Figure } from "@/components/figure";
import { JobList } from "@/components/job-list";
import { FreeWorkers, HeroSearch } from "@/components/worker-list";
import { trades } from "@/content/trades";

const steps = [
  { title: "Find a worker", body: "Choose the work and your city." },
  { title: "Call them", body: "Talk about the job and agree on the price." },
  { title: "Pay them directly", body: "Sajharo takes no cut from either of you." },
];

export default function Home() {
  return (
    <>
      <section className="dark">
        <div className="wrap hero">
          <div className="hero-text">
            <h1>Find a worker near you. Call them directly.</h1>
            <p className="lead">
              Plumbers, masons, painters and helpers list themselves here for free. There is no company in between and no commission.
            </p>
            <HeroSearch />
            <div className="paths">
              <Link href="/post-a-job">
                <strong>Need a full crew?</strong>
                <span>Say how many people and when. Workers come to you.</span>
                <em>Post a job</em>
              </Link>
              <Link href="/list-yourself">
                <strong>Looking for work?</strong>
                <span>Set your own daily rate. Customers call you.</span>
                <em>Put your name up</em>
              </Link>
            </div>
          </div>
          <CrewScene />
        </div>
        <div className="wrap trades">
          <h2>What work do you need done?</h2>
          <ul>
            {trades
              .filter((trade) => trade.featured)
              .map((trade) => (
                <li key={trade.id}>
                  <Link href={`/workers?trade=${trade.id}&city=Kathmandu`}>
                    <strong>{trade.name}</strong>
                    <span lang="ne">{trade.nepali}</span>
                    <Figure figure={trade.figure} viewBox="8 0 190 206" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="tint">
        <div className="wrap band">
          <div className="heading">
            <h2>Free for work in Kathmandu</h2>
            <Link href="/workers" className="button quiet">
              See everyone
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
              <p className="muted">Workers who want a job tell the customer, who picks and calls.</p>
            </div>
            <Link href="/post-a-job" className="button quiet">
              Post a job
            </Link>
          </div>
          <JobList limit={3} />
        </div>
      </section>

      <section className="tint">
        <div className="wrap band">
          <h2>How Sajharo works</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="join">
            <div>
              <h2>Looking for work? Put your name up.</h2>
              <p>Add your name, your trade, your area and your phone number. It costs nothing.</p>
              <Link href="/list-yourself" className="button dark-button">
                List yourself free
              </Link>
            </div>
            <div className="pair" aria-hidden="true">
              <Figure figure="w8" viewBox="0 0 200 230" />
              <Figure figure="w10" viewBox="0 0 200 230" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
