import { act, fireEvent, render, screen, within } from '@/test-utils';
import { levelFor } from './AuroraSky';
import { linesFor } from './GoblinTable';
import { Home } from './Home';
import { bandAt } from './Poster';

const posts = [
  { id: 'building-mezair', title: 'Building Mezair' },
  { id: 'how-i-use-codex', title: 'How I Use Codex' },
];

describe('Home', () => {
  it('introduces the site and links each band to its section', () => {
    render(<Home posts={posts} />);
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveTextContent('Mezair, goblins & npm install');
    within(title)
      .getAllByRole('link')
      .forEach((link) => {
        const id = link.getAttribute('href')!.slice(1);
        expect(document.getElementById(id)).toBeInTheDocument();
      });
  });

  it('keeps the anchors other pages link to', () => {
    render(<Home />);
    [
      'platforms',
      'products',
      'open-source',
      'university-range',
      'writing',
      'work-luca',
      'work-ilancaster',
      'work-icehunter',
      'work-sustainable-packaging',
      'work-aurorawatch',
      'work-prob-ai',
      'work-lexio',
      'work-gmprentice',
      'work-jobmatch-ai',
      'work-mezair-desktop',
      'work-mezair-registry',
      'work-anvil-registry',
      'work-mezair-cloud',
    ].forEach((id) => expect(document.getElementById(id)).toBeInTheDocument());
  });

  it('links to the write-ups and lists posts other than the quoted one', () => {
    render(<Home posts={posts} />);
    expect(screen.getByRole('link', { name: 'More on iLancaster' })).toHaveAttribute(
      'href',
      expect.stringContaining('linkedin.com')
    );
    const list = within(screen.getByRole('region', { name: 'Writing' })).getByRole('list');
    expect(within(list).getByRole('link', { name: 'Building Mezair' })).toBeInTheDocument();
    expect(within(list).queryByRole('link', { name: 'How I Use Codex' })).toBeNull();
  });
});

describe('duck check-in', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const ducks = () => screen.getAllByRole('button', { name: /^Shoo duck/ });

  it('checks in once every duck has gone, then resets', () => {
    render(<Home />);
    fireEvent.click(screen.getByRole('button', { name: 'Check in' }));
    expect(screen.getByText('There are 6 ducks on it.')).toBeInTheDocument();

    ducks().forEach((duck) => fireEvent.click(duck));
    expect(screen.getByRole('button', { name: 'Check in' })).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Check in' }));
    expect(screen.getByText(/^Checked in, with \d+ seconds to spare\.$/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Again' }));
    expect(screen.getByText('Shoo the ducks, then check in.')).toBeInTheDocument();
  });

  it('ends when the lecture does', () => {
    render(<Home />);
    fireEvent.click(ducks()[0]);
    act(() => {
      jest.advanceTimersByTime(20_500);
    });
    expect(screen.getByText('Lecture’s over. The ducks win.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Again' })).toBeInTheDocument();
  });
});

describe('touch', () => {
  it('opens a band under a finger and lets go when the touch becomes a scroll', () => {
    render(<Home />);
    const band = screen.getByRole('link', { name: 'goblins &' });
    fireEvent.pointerDown(band);
    expect(band).toHaveClass('on');
    fireEvent.pointerCancel(band);
    expect(band).not.toHaveClass('on');
  });

  it.each([
    [0, null],
    [0.1, 0],
    [0.5, 1],
    [0.9, 2],
    [1.4, 2],
  ])('at scroll progress %s opens band %s', (progress, band) => {
    expect(bandAt(progress)).toBe(band);
  });

  it('turns the goblin’s eyes towards a moving finger', () => {
    render(<Home />);
    const eyes = document.querySelector<SVGGElement>('#work-gmprentice .eyes')!;
    fireEvent.touchMove(window, { touches: [{ clientX: 200, clientY: 0 }] });
    expect(eyes.style.transform).toBe('translate(26px, 0px)');
  });
});

describe('toy rules', () => {
  it('has a goblin line for every roll', () => {
    for (let roll = 1; roll <= 20; roll += 1) {
      expect(linesFor(roll).length).toBeGreaterThan(0);
    }
  });

  it.each([
    [18, 'All quiet'],
    [50, 'Something’s stirring'],
    [100, 'Amber alert. Coat on.'],
    [247, 'Red alert. Get out!'],
  ])('reads %i nT as “%s”', (activity, label) => {
    expect(levelFor(activity).label).toBe(label);
  });
});
