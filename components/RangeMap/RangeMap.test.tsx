import { render, screen, userEvent } from '@/test-utils';
import { RangeMap } from './RangeMap';

describe('RangeMap', () => {
  it('shows domain filters for the selected portfolio', () => {
    render(<RangeMap scope="university" />);
    for (const name of ['Applied AI', 'Mobile', 'Research', 'Cloud']) {
      expect(screen.getByRole('button', { name: new RegExp(`^${name}`) })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    }
    expect(screen.queryByRole('button', { name: /^Developer tooling/ })).toBeNull();
  });

  it('presses a domain and filters the list alternative', async () => {
    const user = userEvent.setup();
    render(<RangeMap scope="university" />);
    const research = screen.getByRole('button', { name: /^Research/ });

    expect(screen.queryByRole('list', { name: /work on the range map/i })).not.toBeInTheDocument();
    await user.click(research);
    expect(research).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/showing 4 of 6 projects in research/i)).toBeInTheDocument();

    const list = screen.getByRole('list', { name: /work on the range map/i });
    expect(list.querySelectorAll('li')).toHaveLength(4);

    await user.click(research);
    expect(research).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('list', { name: /work on the range map/i })).not.toBeInTheDocument();
  });

  it('expands the project list and identifies independent work', async () => {
    const user = userEvent.setup();
    render(<RangeMap scope="independent" />);
    const disclosure = screen.getByRole('button', { name: 'Show all 4 projects' });

    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
    await user.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('link', { name: 'Mezair Desktop Independent project' })
    ).toHaveAttribute('href', '#work-mezair-desktop');

    expect(screen.queryByRole('link', { name: /LUCA/ })).toBeNull();

    await user.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
  });

  it('can clear a domain filter and keep the full project list open', async () => {
    const user = userEvent.setup();
    render(<RangeMap scope="all" />);
    const research = screen.getByRole('button', { name: /^Research/ });

    await user.click(research);
    const list = screen.getByRole('list', { name: /work on the range map/i });
    expect(list.querySelectorAll('li')).toHaveLength(4);

    await user.click(screen.getByRole('button', { name: 'Show all 10 projects' }));
    expect(research).toHaveAttribute('aria-pressed', 'false');
    expect(list.querySelectorAll('li')).toHaveLength(10);
    await user.click(screen.getByRole('button', { name: 'Hide project list' }));
    expect(list).not.toBeVisible();
  });

  it('links project nodes to their evidence on the page', () => {
    render(<RangeMap scope="university" />);
    expect(screen.getByRole('link', { name: /^LUCA: Careers AI assistant/ })).toHaveAttribute(
      'href',
      '#work-luca'
    );
  });
});
