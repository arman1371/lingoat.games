import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InstallAppCard } from './InstallAppCard';

function fireInstallEvent() {
  const prompt = vi.fn().mockResolvedValue(undefined);
  const e = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt });
  act(() => void window.dispatchEvent(e));
  return { prompt, e };
}

afterEach(() => {
  act(() => void window.dispatchEvent(new Event('appinstalled')));
  vi.restoreAllMocks();
});

it('renders nothing without an install event', () => {
  const { container } = render(<InstallAppCard />);
  expect(container).toBeEmptyDOMElement();
});

it('offers install after beforeinstallprompt, prompts once, hides on appinstalled', async () => {
  render(<InstallAppCard />);
  const { prompt, e } = fireInstallEvent();
  expect(e.defaultPrevented).toBe(true);
  await userEvent.click(screen.getByRole('button', { name: 'Install app' }));
  expect(prompt).toHaveBeenCalledOnce();
  expect(screen.queryByRole('button', { name: 'Install app' })).toBeNull();
});

it('hides the card when the app gets installed', () => {
  render(<InstallAppCard />);
  fireInstallEvent();
  expect(screen.getByRole('button', { name: 'Install app' })).toBeInTheDocument();
  act(() => void window.dispatchEvent(new Event('appinstalled')));
  expect(screen.queryByRole('button', { name: 'Install app' })).toBeNull();
});

it('shows the Add to Home Screen hint on iOS', () => {
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)',
  );
  render(<InstallAppCard />);
  expect(screen.getByText(/Add to Home Screen/)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Install app' })).toBeNull();
});
