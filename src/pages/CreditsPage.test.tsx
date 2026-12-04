import { screen, within } from '@testing-library/react';
import manifest from '@/content/images/manifest.json';
import { renderApp, resetStores } from '@/test/app';

beforeEach(resetStores);

const COUNT = Object.keys(manifest).length;

describe('Image credits', () => {
  it('is linked from the profile', async () => {
    const { user, router } = renderApp('/profile');
    await user.click(await screen.findByRole('link', { name: /Image credits/ }));
    expect(router.state.location.pathname).toBe('/credits');
    expect(await screen.findByRole('heading', { name: 'Image credits' })).toBeInTheDocument();
  });

  it('lists the photo of a word with its author and a link to the Pixabay page', async () => {
    const { user } = renderApp('/credits');
    await user.type(await screen.findByRole('searchbox', { name: 'Search words' }), 'apfel');
    const link = await screen.findByRole('link', { name: /der Apfel/ });
    const [page, author] = manifest['a1-1-einkaufen-apfel'] as [string, string, number];
    expect(link).toHaveAttribute('href', `https://pixabay.com/photos/${page}`);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(link).toHaveTextContent(`Photo by ${author} on Pixabay`);
  });

  it('shows 50 photos at a time and filters by word, meaning or author', async () => {
    const { user } = renderApp('/credits');
    expect(await screen.findByTestId('credits-count')).toHaveTextContent(`${COUNT} photos`);
    const list = screen.getAllByRole('list')[0]!; // photos first, fonts below them
    expect(within(list).getAllByRole('listitem')).toHaveLength(Math.min(50, COUNT));
    if (COUNT > 50) {
      await user.click(screen.getByRole('button', { name: 'Show more' }));
      expect(within(list).getAllByRole('listitem')).toHaveLength(Math.min(100, COUNT));
    }
    await user.type(screen.getByRole('searchbox', { name: 'Search words' }), 'apple');
    expect(
      within(screen.getAllByRole('list')[0]!).getByRole('link', { name: /der Apfel/ }),
    ).toBeVisible();
    await user.clear(screen.getByRole('searchbox', { name: 'Search words' }));
    await user.type(screen.getByRole('searchbox', { name: 'Search words' }), 'zzzz-no-such-word');
    expect(screen.getByText('No photo credits match your search.')).toBeInTheDocument();
  });

  it('credits every font with its copyright and licence', async () => {
    renderApp('/credits');
    const fonts = within(await screen.findByRole('region', { name: 'Fonts' }));
    for (const name of ['Fredoka', 'Plus Jakarta Sans', 'Vazirmatn']) {
      const link = fonts.getByRole('link', {
        name: new RegExp(`${name}.*Copyright.*SIL Open Font License`),
      });
      expect(link).toHaveAttribute('href', expect.stringMatching(/^\/licenses\/fonts\/.+\.txt$/));
    }
  });
});
