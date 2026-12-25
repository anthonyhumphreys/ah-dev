import ProjectsPage from '@/app/projects/page';
import { render, screen, within } from '@/test-utils';

describe('Mezair on the independent projects page', () => {
  it('features Desktop and groups the supporting tools underneath it', () => {
    render(<ProjectsPage />);
    const mezair = within(screen.getByRole('region', { name: 'Mezair projects' }));
    expect(mezair.getByRole('heading', { level: 2 })).toHaveTextContent('Mezair Desktop');
    expect(mezair.getByRole('img', { name: /Mezair Desktop/ })).toBeInTheDocument();
    expect(mezair.getByRole('link', { name: 'Get started with Mezair Desktop' })).toHaveAttribute(
      'href',
      'https://mezair.dev/docs/desktop/quickstart'
    );
    const related = within(mezair.getByRole('list', { name: 'Other Mezair projects' }));
    expect(related.getByRole('link', { name: /Mezair Registry/ })).toHaveAttribute(
      'href',
      'https://mezair.dev/docs/registry/quickstart'
    );
    expect(related.getByRole('link', { name: /Mezair Cloud/ })).toHaveAttribute(
      'href',
      'https://mezair.dev/docs/cloud/overview'
    );
    expect(mezair.queryByRole('heading', { name: 'Lexio' })).not.toBeInTheDocument();
  });
});
