"use client";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function LandingPage() {
  return (
    <div className="bg-gray-900 text-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          className="flex items-center justify-between p-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="text-2xl font-bold">
                Code<span className="text-[#FF9933]">X</span>plores
              </span>
            </a>
          </div>
          <div className="lg:flex lg:flex-1 lg:justify-end">
            <Link
              href="/signup"
              className="text-sm font-semibold leading-6 text-white"
            >
              Get Started <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative isolate px-6 pt-14 lg:px-8">
        {/* Background Gradient */}
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        {/* Hero Section */}
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              From Confusion to Clarity, Your GenAI Career Navigator
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              78% of Indian youth are in the wrong careers. We're changing that.
              Get a personalized, AI-powered roadmap from education to
              employment, in your own language.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/signup"
                className="rounded-md bg-[#FF9933] px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-[#FFB866] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Start Your Career Journey
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mx-auto mt-16 max-w-7xl px-6 lg:px-8 sm:mt-20 md:mt-24 lg:mt-32">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-300">
                One platform for personalized guidance, skill-building, and job
                matching.
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 text-base leading-7 text-gray-300 sm:grid-cols-2 lg:grid-cols-3">
              <div className="relative pl-9">
                <dt className="inline font-semibold text-white">
                  Personalized Roadmaps.
                </dt>
                <dd className="inline">
                  {" "}
                  Our AI analyzes your strengths and market trends to create a
                  step-by-step career path just for you, in 15+ languages.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline font-semibold text-white">
                  Intelligent Skill Building.
                </dt>
                <dd className="inline">
                  {" "}
                  Get daily micro-learning tasks and AI-curated content to build
                  the skills you need for your dream job.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline font-semibold text-white">
                  Voice-First Experience.
                </dt>
                <dd className="inline">
                  {" "}
                  Designed for India. Access all features using voice commands
                  in your local language, even on low-bandwidth connections.
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Background Gradient */}
        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </main>
    </div>
  );
}
