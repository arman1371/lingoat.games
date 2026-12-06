import { screen } from '@testing-library/react';
import { renderApp, resetStores } from '@/test/app';

beforeEach(resetStores);
afterEach(() => vi.unstubAllEnvs());

describe('Legal pages', () => {
  it('shows a notice instead of anyone’s data when the operator is not configured', async () => {
    vi.stubEnv('VITE_OPERATOR_NAME', '');
    renderApp('/impressum');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rechtliche Angaben fehlen' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Musterstr/)).not.toBeInTheDocument();
  });

  it('shows the Impressum with the operator, German first and English below, and is noindex', async () => {
    renderApp('/impressum');
    expect(await screen.findByRole('heading', { level: 1, name: 'Impressum' })).toBeInTheDocument();
    expect(screen.getAllByText(/Musterstr\. 1/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/12345 Musterstadt/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/legal@example\.test/).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 2, name: /Legal notice/ })).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  });

  it('links the contact form in the Impressum, in a new tab, announced in both languages', async () => {
    renderApp('/impressum');
    const [de, en] = await screen.findAllByRole('link', {
      name: /https:\/\/contact\.example\.test\/erika\//,
    });
    expect(de).toHaveAttribute('href', 'https://contact.example.test/erika/');
    expect(de).toHaveAttribute('target', '_blank');
    expect(de).toHaveAttribute('rel', 'noopener noreferrer');
    expect(de).toHaveAccessibleName(/öffnet in einem neuen Tab/);
    expect(en).toHaveAccessibleName(/opens in a new tab/);
    expect(screen.getByText(/Kontaktformular:/)).toBeInTheDocument();
  });

  it('names the contact form provider in the privacy policy', async () => {
    renderApp('/datenschutz');
    expect((await screen.findAllByText(/Clear-Media/)).length).toBe(2);
  });

  it.each(['', 'javascript:alert(1)', 'http://contact.example.test/'])(
    'leaves the contact form out when the link is %j',
    async (value) => {
      vi.stubEnv('VITE_OPERATOR_CONTACT_URL', value);
      renderApp('/impressum');
      expect(
        await screen.findByRole('heading', { level: 1, name: 'Impressum' }),
      ).toBeInTheDocument();
      expect(screen.queryByText(/Kontaktformular/)).not.toBeInTheDocument();
    },
  );

  it('shows the Datenschutzerklärung in both languages', async () => {
    renderApp('/datenschutz');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Datenschutzerklärung' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Privacy policy/ })).toBeInTheDocument();
  });

  it('is linked from the footer and the profile, but not from a game', async () => {
    const { user, router } = renderApp('/');
    await user.click(await screen.findByRole('link', { name: 'Datenschutz' }));
    expect(router.state.location.pathname).toBe('/datenschutz');
    await user.click(await screen.findByRole('link', { name: 'Back to profile' }));
    expect(await screen.findByRole('link', { name: /Imprint/ })).toHaveAttribute(
      'href',
      '/impressum',
    );
    expect(screen.getByRole('link', { name: /Privacy policy/ })).toHaveAttribute(
      'href',
      '/datenschutz',
    );
  });

  it('shows the AI disclaimer in both languages, even without operator details', async () => {
    vi.stubEnv('VITE_OPERATOR_NAME', '');
    renderApp('/haftungsausschluss');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Haftungsausschluss und KI-Hinweis' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Disclaimer and AI notice' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/künstlicher Intelligenz/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/artificial intelligence/).length).toBeGreaterThan(0);
  });

  it('points to the AI disclaimer from the footer and the profile', async () => {
    const { user } = renderApp('/');
    expect(
      await screen.findByRole('link', { name: /AI-generated and may contain mistakes/ }),
    ).toHaveAttribute('href', '/haftungsausschluss');
    await user.click(screen.getByRole('link', { name: 'Profile' }));
    expect(await screen.findByRole('link', { name: /Disclaimer/ })).toHaveAttribute(
      'href',
      '/haftungsausschluss',
    );
  });

  it('keeps the main site indexable and the game free of legal links', async () => {
    renderApp('/play/a1-1-food-flashcards');
    await screen.findByRole('main');
    expect(screen.queryByRole('link', { name: 'Impressum' })).not.toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });
});
