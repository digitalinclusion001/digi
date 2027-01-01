
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grow Digital Together | Fundraising Gala",
  description:
    "Join Digital Inclusion Initiative in expanding access to digital skills, technology, and opportunity in 2027.",
};

const programmes = [
  {
    number: "01",
    title: "Digital Skills and Economic Empowerment",
    description:
      "Through four learning cohorts, we will provide 800 learners with access to professional courses and practical skills that can help them pursue employment, remote work, and entrepreneurship.",
    image: "/images/blog/BeatCode1.0.jpg",
    imageAlt: "Participants taking part in a creative coding activity at BeatCode 1.0",
    imageCaption: "Learning through practical, hands-on technology activities.",
    imagePosition: "object-center",
  },
  {
    number: "02",
    title: "Webinars and Learning Conversations",
    description:
      "Six webinars will bring learners, practitioners, and industry voices together to explore digital literacy, artificial intelligence, employability, gender inclusion, and turning skills into income.",
    image: "/images/blog/DIILaunch.JPG",
    imageAlt: "Linda presenting the Digital Inclusion Initiative's mission at its launch",
    imageCaption: "Linda introducing the mission behind Digital Inclusion Initiative.",
    imagePosition: "object-center",
  },
  {
    number: "03",
    title: "Hackathons and School Outreach",
    description:
      "Our school programmes give young people the opportunity to experiment with technology, solve problems, work in teams, and build projects. In 2027, we plan to deliver four hackathons and follow-up learning visits.",
    image: "/images/blog/BeatCode3.0Session.png",
    imageAlt: "Students listening as a facilitator teaches Python at BeatCode 3.0",
    imageCaption: "Students learning Python during BeatCode 3.0.",
    imagePosition: "object-center",
  },
  {
    number: "04",
    title: "Campus Ambassadors",
    description:
      "We will build on our university pilot by supporting student ambassadors who can connect their campuses to learning opportunities, encourage participation, and help more young people access digital skills.",
    image: "/images/blog/AishaIDGC.png",
    imageAlt: "Aisha presenting a prize to the winner of an essay competition at Eridan",
    imageCaption: "Celebrating young people and recognising their achievements.",
    imagePosition: "object-center",
  },
  {
    number: "05",
    title: "Media, Research and Partnerships",
    description:
      "We will strengthen the evidence, communications, and relationships behind our work. This includes sharing stories, contributing to conversations about digital inclusion in Nigeria, and building partnerships that can extend our reach.",
  },
];

const impactStories = [
  {
    image: "/images/blog/BeatCode3.0Photo.png",
    alt: "Osas and a volunteer presenting an award to the winning team at BeatCode 3.0",
    caption: "Recognising the winning team at BeatCode 3.0.",
  },
  {
    image: "/images/blog/BeatCode3.0Session.png",
    alt: "Students taking part in a Python learning session at BeatCode 3.0",
    caption: "Making technology practical, collaborative, and accessible.",
  },
  {
    image: "/images/blog/AishaIDGC.png",
    alt: "Aisha presenting a 250,000 naira prize to an essay competition winner",
    caption: "Celebrating the ideas and achievements of young people.",
  },
];

const contactEmail = "info@digitalinclusioninitiative.org";
const donateUrl = "https://digitalinclusioninitiative.org/donate";

export default function GalaPage() {
  return (
    <main className="font-sans bg-white text-[#292333]">
      {/* HERO */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#21152e]">
        <Image
          src="/images/blog/BeatCode1.0.jpg"
          alt="Young people participating in a hands-on coding activity"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#21152e]/95 via-[#21152e]/80 to-[#21152e]/45" />
        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] !text-white/80">
              Digital Inclusion Initiative presents
            </p>
            <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight !text-white sm:text-6xl lg:text-7xl">
              Grow Digital Together
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed !text-white/90 sm:text-2xl">
              Talent is everywhere. Opportunity isn&apos;t.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 !text-white/80 sm:text-lg">
              Help us make digital skills, technology, and opportunity more
              accessible to young people and underserved communities across
              Nigeria.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={donateUrl}
                className="inline-flex items-center justify-center rounded-full bg-[#61abbb] px-8 py-4 text-sm font-bold !text-[#21152e] transition hover:bg-white"
              >
                Donate to the campaign
              </a>
              <a
                href="#tickets"
                className="inline-flex items-center justify-center rounded-full border border-white/70 px-8 py-4 text-sm font-semibold !text-white transition hover:bg-white hover:!text-[#21152e]"
              >
                Attend the gala
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/25 pt-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest !text-white/65">
                  Gala date
                </p>
                <p className="mt-2 text-lg font-semibold !text-white">
                  20 March 2027
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest !text-white/65">
                  Venue
                </p>
                <p className="mt-2 text-lg font-semibold !text-white">
                  DoubleTree by Hilton London Elstree
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest !text-white/65">
                  Campaign target
                </p>
                <p className="mt-2 text-lg font-semibold !text-white">
                  £20,000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
            Why this matters
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#292333] sm:text-4xl">
            Access to technology should lead to real opportunity.
          </h2>
          <div className="mt-7 space-y-5 text-base leading-8 text-[#5d5863]">
            <p>
              Having access to a phone or an internet connection does not
              automatically mean someone has the skills, support, or resources
              to benefit from the digital world.
            </p>
            <p>
              For many young people and underserved communities in Nigeria,
              the cost of devices, data, and quality learning remains a
              significant barrier.
            </p>
            <p>
              Digital Inclusion Initiative works to address these barriers
              through digital skills training, access to learning
              opportunities, practical technology programmes, and community
              engagement.
            </p>
          </div>
          <a
            href={donateUrl}
            className="mt-8 inline-flex items-center rounded-full bg-[#5f3b86] px-7 py-3.5 text-sm font-semibold !text-white transition hover:bg-[#472b67]"
          >
            Support our work
          </a>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-2xl bg-[#eee8f3] sm:min-h-[480px]">
          <Image
            src="/images/blog/DIILaunch.JPG"
            alt="Linda presenting the mission of Digital Inclusion Initiative at its launch"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-7 pb-7 pt-20">
            <p className="text-sm font-medium !text-white/85">
              The mission behind the work
            </p>
            <p className="mt-1 text-xl font-semibold !text-white">
              Making digital inclusion meaningful.
            </p>
          </div>
        </div>
      </section>

      {/* IMPACT NUMBERS */}
      <section className="bg-[#f5f1f8] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
              The work so far
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292333] sm:text-4xl">
              Progress worth building on.
            </h2>
            <p className="mt-4 leading-7 text-[#625c68]">
              Our programmes are creating opportunities for learners and
              communities. Here are three indicators from our work.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#d9cde3] pt-10 sm:grid-cols-3">
            <div>
              <p className="text-5xl font-bold tracking-tight text-[#5f3b86]">
                12
              </p>
              <p className="mt-3 text-base font-semibold text-[#292333]">
                Partner institutions
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6b6570]">
                Institutions connected to our learning initiatives.
              </p>
            </div>
            <div>
              <p className="text-5xl font-bold tracking-tight text-[#5f3b86]">
                2,429
              </p>
              <p className="mt-3 text-base font-semibold text-[#292333]">
                Learning hours
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6b6570]">
                Time invested by learners in building their skills.
              </p>
            </div>
            <div>
              <p className="text-5xl font-bold tracking-tight text-[#5f3b86]">
                40
              </p>
              <p className="mt-3 text-base font-semibold text-[#292333]">
                BeatCode 3.0 participants
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6b6570]">
                Secondary school students taking part in creative coding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2027 PROGRAMMES */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
            Looking ahead
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292333] sm:text-4xl">
            What we are building in 2027.
          </h2>
          <p className="mt-5 text-base leading-8 text-[#625c68]">
            Our 2027 programme brings together learning, practical experience,
            community engagement, and advocacy. Each workstream contributes
            to a wider goal: making digital opportunity more accessible.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => (
            <article
              key={programme.number}
              className="overflow-hidden rounded-2xl border border-[#e9e4ed] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {programme.image ? (
                <div className="relative h-60 overflow-hidden bg-[#eee8f3]">
                  <Image
                    src={programme.image}
                    alt={programme.imageAlt ?? ""}
                    fill
                    className={`object-cover ${programme.imagePosition ?? ""}`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              ) : (
                <div className="flex h-60 flex-col justify-between bg-[#eee8f3] p-7">
                  <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
                    2027 programme
                  </span>
                  <p className="max-w-xs text-2xl font-semibold leading-snug text-[#5f3b86]">
                    Building the evidence and relationships for wider impact.
                  </p>
                </div>
              )}

              <div className="p-7">
                <p className="text-xs font-bold tracking-[0.18em] text-[#61a2b1]">
                  PROGRAMME {programme.number}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug text-[#292333]">
                  {programme.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#625c68]">
                  {programme.description}
                </p>
                {programme.imageCaption && (
                  <p className="mt-5 border-t border-[#eee9f1] pt-4 text-xs leading-5 text-[#817987]">
                    {programme.imageCaption}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PHOTO STORIES */}
      <section className="bg-[#f5f1f8] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
                From our programmes
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292333] sm:text-4xl">
                Opportunity takes many forms.
              </h2>
              <p className="mt-4 leading-7 text-[#625c68]">
                From learning new skills to sharing ideas and celebrating
                achievement, these moments reflect the people at the centre
                of our work.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {impactStories.map((story) => (
              <figure
                key={story.image}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative h-72 bg-[#e9e1ef]">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="px-6 py-5 text-sm leading-6 text-[#625c68]">
                  {story.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FUNDRAISING CASE */}
      <section className="bg-[#21152e] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] !text-[#a9dce4]">
              Help make it possible
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight !text-white sm:text-5xl">
              Help us grow digital opportunity.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 !text-white/80">
              We are raising £20,000 towards delivering our 2027 programme.
              Your contribution will help us meet the practical costs of
              making these activities happen, from learning resources and
              data to equipment, facilitators, transport, venues, and
              programme delivery.
            </p>
            <a
              href={donateUrl}
              className="mt-9 inline-flex rounded-full bg-[#61abbb] px-8 py-4 text-sm font-bold !text-[#21152e] transition hover:bg-white"
            >
              Donate to the campaign
            </a>
          </div>
<div className="overflow-hidden rounded-2xl bg-white shadow-sm">
  <img
    src="/images/blog/gala-venue.jpg"
    alt="Banquet-style event setup at DoubleTree by Hilton London Elstree"
    className="h-72 w-full rounded-2xl object-cover sm:h-96"
  />
  <p className="px-5 py-4 text-xs leading-5 text-[#817987]">
    Venue photograph courtesy of DoubleTree by Hilton London Elstree.
    The final gala room arrangement is subject to confirmation.
  </p>
</div>
          <div className="rounded-2xl border border-white/20 bg-white/5 p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] !text-white/65">
              Our 2027 fundraising target
            </p>
            <p className="mt-5 text-6xl font-bold tracking-tight !text-white sm:text-7xl">
              £20,000
            </p>
            <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-0 rounded-full bg-[#61abbb]" />
            </div>
            <p className="mt-5 text-sm leading-6 !text-white/70">
              Every contribution brings us closer to delivering learning and
              technology opportunities to more people.
            </p>
          </div>
        </div>
      </section>

      {/* TICKETS AND TABLES */}
      <section id="tickets" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
            Join us in London
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292333] sm:text-4xl">
            Be part of the evening.
          </h2>
          <p className="mt-5 leading-8 text-[#625c68]">
            Join supporters, friends, and people who believe in a more
            digitally inclusive future for an evening of conversation,
            connection, and support for our 2027 programme.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e9e4ed] p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-[#61a2b1]">
              Individual guests
            </p>
            <h3 className="mt-4 text-2xl font-bold text-[#292333]">
              Individual tickets
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#625c68]">
              Join us for the gala and be part of an evening supporting
              digital inclusion.
            </p>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Gala individual ticket enquiry")}`}
              className="mt-8 inline-flex rounded-full bg-[#5f3b86] px-6 py-3 text-sm font-semibold !text-white transition hover:bg-[#472b67]"
            >
              Enquire about tickets
            </a>
          </div>

          <div className="rounded-2xl border border-[#e9e4ed] p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-[#61a2b1]">
              Groups and organisations
            </p>
            <h3 className="mt-4 text-2xl font-bold text-[#292333]">
              Book a table
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#625c68]">
              Attend with colleagues, friends, or your organisation. Contact
              us to discuss table availability.
            </p>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Gala table booking enquiry")}`}
              className="mt-8 inline-flex rounded-full border border-[#5f3b86] px-6 py-3 text-sm font-semibold text-[#5f3b86] transition hover:bg-[#5f3b86] hover:!text-white"
            >
              Enquire about a table
            </a>
          </div>

          <div className="rounded-2xl border border-[#e9e4ed] p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-[#61a2b1]">
              Support the campaign
            </p>
            <h3 className="mt-4 text-2xl font-bold text-[#292333]">
              Support our work
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#625c68]">
              You do not have to attend the gala to contribute. Supporters
              anywhere can donate towards our 2027 programme.
            </p>
            <a
              href={donateUrl}
              className="mt-8 inline-flex rounded-full border border-[#5f3b86] px-6 py-3 text-sm font-semibold text-[#5f3b86] transition hover:bg-[#5f3b86] hover:!text-white"
            >
              Make a donation
            </a>
          </div>
        </div>
      </section>

      {/* EVENT DETAILS */}
      <section className="bg-[#f5f1f8] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#5f3b86]">
              Save the date
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292333] sm:text-4xl">
              Grow Digital Together Gala
            </h2>
            <p className="mt-6 leading-8 text-[#625c68]">
              We look forward to welcoming supporters and guests for an
              evening dedicated to expanding digital opportunity.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="border-b border-[#eee9f1] pb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#817987]">
                Date
              </p>
              <p className="mt-2 text-lg font-semibold text-[#292333]">
                Saturday, 20 March 2027
              </p>
            </div>
            <div className="border-b border-[#eee9f1] py-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#817987]">
                Venue
              </p>
              <p className="mt-2 text-lg font-semibold text-[#292333]">
                DoubleTree by Hilton London Elstree
              </p>
              <p className="mt-1 text-sm leading-6 text-[#625c68]">
                Barnet Bypass, Borehamwood, WD6 5PU, United Kingdom
              </p>
            </div>
            <div className="pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#817987]">
                Enquiries
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-2 inline-block font-semibold text-[#5f3b86] underline underline-offset-4"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#5f3b86] px-6 py-20 text-center sm:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight !text-white sm:text-4xl">
            A more inclusive digital future is possible.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 !text-white/85">
            Help us make it possible for more people to learn, participate,
            and find opportunity in the digital world.
          </p>
          <a
            href={donateUrl}
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-[#5f3b86] transition hover:bg-[#e9e1ef]"
          >
            Donate to Digital Inclusion Initiative
          </a>
        </div>
      </section>
    </main>
  );
}
