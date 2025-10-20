import { useState, useEffect } from 'react'
import { PLATFORM_TIPS } from '../data/platformTips'

type Props = {}

function cleanArr(s: string) {
  return s.split(',').map(x=>x.trim()).filter(Boolean)
}

export default function BooleanGenerator(_props:Props) {
  const [title, setTitle] = useState('')
  const [skills, setSkills] = useState('')
  const [location, setLocation] = useState('')
  const [exclude, setExclude] = useState('')
  const [platform, setPlatform] = useState('linkedin')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(()=>{
    build()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, skills, location, exclude, platform])

  function build() {
    const skillsArr = cleanArr(skills)
    const titlePart = title ? `(${title.split(' ').map(t=>t.trim()).filter(Boolean).join(' OR ')})` : ''
    const skillsPart = skillsArr.length ? `(${skillsArr.map(s=>s.includes(' ') ? `"${s}"` : s).join(' OR ')})` : ''
    const locationPart = location ? `("${location}")` : ''
    const excludeArr = cleanArr(exclude)
    const notPart = excludeArr.length ? ` NOT (${excludeArr.join(' OR ')})` : ''
    let base = ''
    // platform specific wrappers
    if (platform === 'linkedin') {
      base = `${titlePart || skillsPart} ${skillsPart ? 'AND ' + skillsPart : ''} ${location ? 'AND ' + location : ''}`
      base = `site:linkedin.com/in ${base} ${notPart}`
    } else if (platform === 'github') {
      // search users and repos
      base = `${titlePart || skillsPart} ${skillsPart ? 'AND ' + skillsPart : ''}`
      base = `${base} ${location ? 'AND ' + location : ''}`
      base = `site:github.com ${base} ${notPart}`
    } else if (platform === 'google') {
      base = `${titlePart || skillsPart} ${skillsPart ? '' : ''}`
      base = `${base} ${location ? '"' + location + '"' : ''}`
      base = `${base} ${notPart}`
    } else if (platform === 'stackoverflow') {
      base = `${skillsPart || titlePart} ${location ? '"' + location + '"' : ''}`
      base = `site:stackoverflow.com/users ${base} ${notPart}`
    } else if (platform === 'indeed') {
      base = `${titlePart || skillsPart} ${skillsPart ? '' : ''} ${location ? 'AND ' + location : ''}`
      base = `${base} ${notPart}`
    } else {
      // generic
      base = `${titlePart} ${skillsPart} ${locationPart} ${notPart}`
    }
    // cleanup spaces
    base = base.replace(/\s+/g,' ').trim()
    setResult(base)
  }

  async function doCopy() {
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(()=>setCopied(false), 1800)
    } catch(e){
      console.error(e)
    }
  }

  const tip = PLATFORM_TIPS[platform] ? PLATFORM_TIPS[platform].tip : ''

  return (
    <div className="bg-white dark:bg-slate-800 shadow rounded p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Job title (e.g. Java Developer)" className="p-3 border rounded" />
        <input value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Skills (comma separated, e.g. Spring, Microservices)" className="p-3 border rounded" />
        <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Location (optional)" className="p-3 border rounded" />
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <select value={platform} onChange={e=>setPlatform(e.target.value)} className="p-3 border rounded">
          <option value="linkedin">LinkedIn</option>
          <option value="github">GitHub</option>
          <option value="google">Google X-Ray</option>
          <option value="stackoverflow">StackOverflow</option>
          <option value="indeed">Indeed</option>
          <option value="kaggle">Kaggle</option>
          <option value="twitter">Twitter/X</option>
          <option value="dribbble">Dribbble</option>
          <option value="angellist">AngelList</option>
        </select>
        <input value={exclude} onChange={e=>setExclude(e.target.value)} placeholder="Exclude terms (comma separated)" className="p-3 border rounded" />
        <div className="flex items-center space-x-2">
          <button onClick={build} className="px-4 py-2 rounded border">Generate</button>
          <button onClick={()=>{ setTitle(''); setSkills(''); setLocation(''); setExclude('') }} className="px-4 py-2 rounded border text-sm">Reset</button>
        </div>
      </div>

      <div className="mt-6">
        <label className="text-xs text-slate-500">Generated string</label>
        <div className="mt-2 p-4 rounded bg-slate-50 dark:bg-slate-900 border min-h-[80px] relative">
          <pre className="whitespace-pre-wrap break-words">{result || <span className="text-slate-400">Your generated search will appear here</span>}</pre>
          <div className="absolute top-3 right-3 flex items-center space-x-2">
            <button onClick={doCopy} className="px-3 py-1 rounded border text-sm">Copy</button>
            {copied ? <span className="copy-badge">Copied</span> : null}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded border bg-slate-50 dark:bg-slate-900">
          <div className="text-sm font-semibold">Platform Tip — {PLATFORM_TIPS[platform]?.label || platform}</div>
          <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tip}</div>
        </div>
        <div className="p-4 rounded border bg-slate-50 dark:bg-slate-900">
          <div className="text-sm font-semibold">Outreach Suggestion</div>
          <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {result ? (
              <div>
                <p>Short opener you can copy:</p>
                <blockquote className="mt-2 p-3 bg-white dark:bg-slate-800 rounded border italic">Hi [Name], I saw your work on {PLATFORM_TIPS[platform]?.label || platform} and was impressed by your experience with {skills ? skills.split(',')[0] : 'relevant technologies'}. Are you open to a quick chat about a role focused on {title || 'this area'}?</blockquote>
                <p className="mt-2 text-xs text-slate-400">Tip: personalize by mentioning a project or post you liked.</p>
              </div>
            ) : <div className="text-slate-400">Generate a string to see outreach suggestions.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
