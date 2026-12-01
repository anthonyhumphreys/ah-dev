import { render, screen, userEvent } from '@/test-utils';
import { RangeMap } from './RangeMap';

describe('RangeMap', () => {
  it('renders a toggle button for each domain', () => {
    render(<RangeMap />);
    for (const name of ['Applied AI', 'Mobile', 'Research', 'Cloud', 'Developer tooling']) {
      expect(screen.getByRole('button', { name: new RegExp(`^${name}`) })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    }
  });

  it('presses a domain and filters the list alternative', async () => {
    const user = userEvent.setup();
    render(<RangeMap />);
    const research = screen.getByRole('button', { name: /^Research/ });

    expect(screen.queryByRole('list', { name: /work on the range map/i })).not.toBeInTheDocument();
    await user.click(research);
    expect(research).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/showing 4 of 10 projects in research/i)).toBeInTheDocument();

    const list = screen.getByRole('list', { name: /work on the range map/i });
    expect(list.querySelectorAll('li')).toHaveLength(4);

    await user.click(research);
    expect(research).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('list', { name: /work on the range map/i })).not.toBeInTheDocument();
  });

  it('expands the project list and identifies independent work', async () => {
    const user = userEvent.setup();
    render(<RangeMap />);
    const disclosure = screen.getByRole('button', { name: 'Show all 10 projects' });

    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
    await user.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('link', { name: 'Mezair Registry Independent project' })
    ).toHaveAttribute('href', '#work-mezair-registry');

    await user.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
  });

  it('links project nodes to their evidence on the page', () => {
    render(<RangeMap />);
    expect(screen.getByRole('link', { name: /^LUCA: Careers AI assistant/ })).toHaveAttribute(
      'href',
      '#work-luca'
    );
  });
});
