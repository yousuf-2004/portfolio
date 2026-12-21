import { ArrowUp } from 'lucide-react'
import { links, profile, repos } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap flex flex-col gap-6 text-sm text-ash md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Motion.{' '}
          <a href={repos.portfolio} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
            Source
          </a>
        </p>
        <div className="flex items-center gap-6">
          <a href={links.codeforces} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            Codeforces
          </a>
          <a href={links.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LeetCode
          </a>
          <a href="#top" className="inline-flex items-center gap-1.5 text-ink">
            <ArrowUp size={15} aria-hidden /> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
