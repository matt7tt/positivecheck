import { render, screen } from '@testing-library/react'
import Page, { metadata } from '@/app/blog/how-to-choose-ai-patient-outreach-platform/page'
import { OUTREACH_GUIDE_FAQ } from '@/components/blog-posts/how-to-choose-ai-patient-outreach-platform'
import { OUTREACH_GUIDE_POST as post, listedPosts } from '@/lib/blog-posts'
import sitemap from '@/app/sitemap'

jest.mock('@/components/shared/public-header', () => ({ PublicHeader: () => null }))
jest.mock('@/components/shared/public-footer', () => ({ PublicFooter: () => null }))

describe('Outreach buying guide', () => {
  it('renders the article with its SEO title, sources and internal links', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(post.title)
    expect(metadata.title).toBe('How to Choose an AI Patient Outreach Platform: 10 Questions')
    for (const href of ['/platform', '/resources/implementation-guide', '/about/clinical-standards', '/roi-calculator'])
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull()
    expect(container.querySelectorAll('table')).toHaveLength(3)
    expect(container.innerHTML).not.toContain('Publishing notes')
  })

  it('keeps visible FAQ answers identical to the FAQ schema', () => {
    const { container } = render(<Page />)
    const schemas = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(s => JSON.parse(s.textContent || '{}'))
    const faq = schemas.find(s => s['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(9)
    for (const item of OUTREACH_GUIDE_FAQ) {
      expect(screen.getByText(item.answer)).toBeVisible()
      expect(faq.mainEntity).toContainEqual(expect.objectContaining({ name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
    }
  })

  it('appears on the blog and listed in the sitemap', () => {
    expect(listedPosts).toContain(post)
    expect(sitemap()).toContainEqual(expect.objectContaining({ url: `https://www.positivecheck.com/blog/${post.slug}` }))
  })
})
