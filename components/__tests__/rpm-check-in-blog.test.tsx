import { fireEvent, render, screen } from '@testing-library/react'
import Page, { metadata } from '@/app/blog/ai-check-in-calls-remote-patient-monitoring/page'
import { RPM_CHECK_IN_FAQ } from '@/components/blog-posts/ai-check-in-calls-remote-patient-monitoring'
import { RPM_CHECK_IN_POST as post, listedPosts } from '@/lib/blog-posts'
import sitemap from '@/app/sitemap'

jest.mock('@/components/shared/public-header', () => ({ PublicHeader: () => null }))
jest.mock('@/components/shared/public-footer', () => ({ PublicFooter: () => null }))

describe('RPM check-in vendor comparison', () => {
  it('renders the article with its SEO title, sources and internal links', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(post.title)
    expect(metadata.title).toBe('AI Check-In Calls for RPM: Compare Vendors and Platforms')
    for (const href of ['/solutions/remote-patient-monitoring/faq', '/blog/how-to-choose-ai-patient-outreach-platform', '/about/clinical-standards'])
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull()
    expect(container.querySelectorAll('table')).toHaveLength(2)
    expect(container.innerHTML).not.toContain('Publishing notes')
  })

  it.each([
    ['Get a call from Lola', 'Request a call from Lola'],
    ['Schedule an RPM demo', 'Book a 15-minute workflow demo'],
  ])('opens the form for %s', (name, title) => {
    render(<Page />)
    fireEvent.click(screen.getByRole('button', { name }))
    expect(screen.getByRole('dialog', { name: title })).toBeVisible()
  })

  it('keeps visible FAQ answers identical to the FAQ schema', () => {
    const { container } = render(<Page />)
    const schemas = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(s => JSON.parse(s.textContent || '{}'))
    expect(schemas.map(schema => schema['@type'])).toEqual(expect.arrayContaining(['BlogPosting', 'BreadcrumbList']))
    const faq = schemas.find(s => s['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(9)
    for (const item of RPM_CHECK_IN_FAQ) {
      expect(screen.getByText(item.answer)).toBeVisible()
      expect(faq.mainEntity).toContainEqual(expect.objectContaining({ name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
    }
  })

  it('appears on the blog and listed in the sitemap', () => {
    expect(listedPosts).toContain(post)
    expect(sitemap()).toContainEqual(expect.objectContaining({ url: `https://www.positivecheck.com/blog/${post.slug}` }))
  })
})
