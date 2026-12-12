import { render, screen, within } from '@/test-utils';
import { Welcome } from './Welcome';

describe('Welcome component', () => {
  it('renders the site intro', () => {
    render(<Welcome />);
    expect(
      screen.getByRole('heading', {
        name: 'From idea to working software',
        level: 1,
      })
    ).toBeInTheDocument();
    const independent = screen.getByRole('region', { name: 'Independent work' });
    const university = screen.getByRole('region', { name: 'Lancaster University work' });
    const map = screen.getByRole('group', { name: 'Project range map' });
    expect(screen.queryByText(/projects by domain/i)).not.toBeInTheDocument();
    expect(screen.getAllByRole('group', { name: 'Filter the range map by domain' })).toHaveLength(
      1
    );
    expect(within(map).getByRole('link', { name: /^LUCA:.*Lancaster University/ })).toHaveAttribute(
      'href',
      '#work-luca'
    );
    expect(
      within(map).getByRole('link', { name: /^Mezair Desktop:.*Independent project/ })
    ).toHaveAttribute('href', '#work-mezair-desktop');
    expect(within(independent).queryByRole('heading', { name: 'LUCA' })).toBeNull();
    expect(within(university).getByRole('heading', { name: 'LUCA' })).toBeInTheDocument();
    expect(within(university).queryByRole('heading', { name: 'Mezair Desktop' })).toBeNull();
  });
});

describe('Welcome evidence', () => {
  it('keeps anchor targets and evidence card ids', () => {
    render(<Welcome />);
    for (const id of [
      'platforms',
      'products',
      'open-source',
      'experience',
      'range',
      'university-range',
      'writing',
      'work-luca',
      'work-mezair-desktop',
      'work-mezair-registry',
      'work-anvil-registry',
      'work-mezair-cloud',
    ]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: /LUCA: LinkedIn write-up/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer'
    );
    expect(screen.getByRole('link', { name: 'Lancaster University work' })).toHaveAttribute(
      'href',
      '#platforms'
    );
    expect(screen.getByRole('link', { name: 'Independent projects' })).toHaveAttribute(
      'href',
      '/projects'
    );
    expect(screen.getByRole('link', { name: 'Get started with Mezair Desktop' })).toHaveAttribute(
      'href',
      'https://mezair.dev/docs/desktop/quickstart'
    );
  });
});
