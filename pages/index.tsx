import dynamic from 'next/dynamic'
import BooleanGenerator from '../components/BooleanGenerator'

export default function Home() {
  return (
    <div className="mx-auto container">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">SourceSmart — Private Beta</h1>
        <p className="mt-2 text-slate-500">Find Smarter. Connect Faster. — Recruiter-first Boolean & X-ray generator</p>
      </div>

      <BooleanGenerator />

      <div className="mt-8 text-sm text-slate-500">
        <p>This is a private beta build. Share feedback to help us improve the generator, outreach tips, and platform coverage.</p>
      </div>
    </div>
  )
}
