import { fireEvent, render, screen } from '@testing-library/react'
import Page, { metadata } from '@/app/blog/virtual-assistant-vs-patient-check-ins/page'
import { VIRTUAL_ASSISTANT_FAQ } from '@/components/blog-posts/virtual-assistant-vs-patient-check-ins'
import { VIRTUAL_ASSISTANT_POST as post, listedPosts } from '@/lib/blog-posts'
import sitemap from '@/app/sitemap'

jest.mock('@/components/shared/public-header', () => ({ PublicHeader: () => null }))
jest.mock('@/components/shared/public-footer', () => ({ PublicFooter: () => null }))

describe('Virtual assistant comparison', () => {
  it('renders the article with its SEO title, sources and internal links', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(post.title)
    expect(metadata.title).toBe('AI Receptionist vs. AI Patient Outreach: What’s the Difference?')
    for (const href of ['/blog/introducing-ai-care-assistant-to-patients', '/blog/how-to-choose-ai-patient-outreach-platform', '/blog/ai-patient-outreach-glp-1-clinics'])
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull()
    expect(screen.getAllByRole('row')).toHaveLength(8)
    expect(container.innerHTML).not.toContain('Publishing notes')
  })

  it('links to booking and opens the Lola call form', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Book a 15-minute call' })).toHaveAttribute('href', '/book')
    fireEvent.click(screen.getByRole('button', { name: 'Get a check-in call from Lola' }))
    expect(screen.getByRole('dialog', { name: 'Request a call from Lola' })).toBeVisible()
  })

  it('keeps visible FAQ answers identical to the FAQ schema', () => {
    const { container } = render(<Page />)
    const schemas = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(s => JSON.parse(s.textContent || '{}'))
    expect(schemas.map(schema => schema['@type'])).toEqual(expect.arrayContaining(['BlogPosting', 'BreadcrumbList']))
    const faq = schemas.find(s => s['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(5)
    for (const item of VIRTUAL_ASSISTANT_FAQ) {
      expect(screen.getByRole('heading', { name: item.question }).nextElementSibling).toHaveTextContent(item.answer)
      expect(faq.mainEntity).toContainEqual(expect.objectContaining({ name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
    }
  })

  it('appears on the blog and listed in the sitemap', () => {
    expect(listedPosts).toContain(post)
    expect(sitemap()).toContainEqual(expect.objectContaining({ url: `https://www.positivecheck.com/blog/${post.slug}` }))
  })
})
