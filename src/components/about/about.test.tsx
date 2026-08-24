import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AboutPage from '@/app/[locale]/about/page';
import { about } from '@/data/about';

describe('about page (founders)', () => {
  it('renders a published founder — portrait, name and bio', async () => {
    // AboutPage is an async server component. With no reachable DB the founders
    // resolver falls back to the shipped founder (Dr Shereen Williams).
    render(await AboutPage());

    const img = document.querySelector<HTMLImageElement>(`img[src="${about.portrait}"]`);
    expect(img, 'founder portrait should render').not.toBeNull();
    expect(img!.alt).toBeTruthy();

    // The founder card <h2> (level 2), tolerant of "Dr" vs "Dr." across the
    // DB-backed and static-fallback paths.
    expect(
      screen.getByRole('heading', { level: 2, name: /Dr\.? Shereen Williams/i }),
    ).toBeInTheDocument();
    // Her proof points now live inside her bio, attributed to her specifically.
    expect(screen.getByText(/Currency of Kindness/i)).toBeInTheDocument();
    expect(screen.getByText(/25 years/i)).toBeInTheDocument();
  });

  it('ends with a CTA to /book', async () => {
    render(await AboutPage());
    // AboutPage() with no args defaults locale to 'en' → the CTA is prefixed.
    expect(screen.getByRole('link', { name: 'Book a session' })).toHaveAttribute('href', '/en/book');
  });
});
