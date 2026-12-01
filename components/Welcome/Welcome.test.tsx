import { render, screen } from '@/test-utils';
import { Welcome } from './Welcome';

describe('Welcome component', () => {
  it('renders the site intro', () => {
    render(<Welcome />);
    expect(
      screen.getByRole('heading', {
        name: /from idea to working software/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/ship software they can run and improve/i)).toBeInTheDocument();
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
