import { useState } from 'react'

const initial = { title: '', problemStatement: '', description: '', domain: '', technologies: '', expectedImpact: '' }
const domains = ['Sustainability', 'Student Life', 'Healthcare', 'Mobility', 'Learning', 'Community']

export default function IdeaForm({ idea, onSubmit, loading }) {
  const [form, setForm] = useState(idea ? { ...idea, technologies: idea.technologies?.join(', ') || '' } : initial)
  const [errors, setErrors] = useState({})
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (form.title.trim().length < 5) next.title = 'Use at least 5 characters.'
    if (form.problemStatement.trim().length < 15) next.problemStatement = 'Describe the problem in at least 15 characters.'
    if (!form.description.trim()) next.description = 'Please add a detailed description.'
    if (!form.domain) next.domain = 'Choose a domain.'
    if (!form.technologies.trim()) next.technologies = 'Add at least one technology.'
    if (!form.expectedImpact.trim()) next.expectedImpact = 'Explain the expected impact.'
    setErrors(next)
    if (!Object.keys(next).length) onSubmit({ ...form, technologies: form.technologies.split(',').map((item) => item.trim()).filter(Boolean) })
  }
  const field = (name, label, type = 'input', placeholder = '') => <label className="form-field"><span>{label}</span>{type === 'textarea' ? <textarea name={name} value={form[name]} onChange={change} placeholder={placeholder} rows="4" /> : <input name={name} value={form[name]} onChange={change} placeholder={placeholder} />}{errors[name] && <small>{errors[name]}</small>}</label>
  return <form className="idea-form" onSubmit={submit}>{field('title', 'Idea title', 'input', 'A clear, memorable title')}{field('problemStatement', 'Problem statement', 'textarea', 'What campus or community problem are you solving?')}{field('description', 'Detailed description', 'textarea', 'How would your solution work?')}<div className="form-grid"><label className="form-field"><span>Domain</span><select name="domain" value={form.domain} onChange={change}><option value="">Select a domain</option>{domains.map((domain) => <option key={domain}>{domain}</option>)}</select>{errors.domain && <small>{errors.domain}</small>}</label>{field('technologies', 'Technologies', 'input', 'React, IoT, Python')}</div>{field('expectedImpact', 'Expected impact', 'textarea', 'What changes if this idea succeeds?')}<button className="primary-button submit-button" disabled={loading}>{loading ? 'Saving idea...' : idea ? 'Update idea' : 'Submit idea'}</button></form>
}
