import Icon from './Icon';
import Reveal from './Reveal';
import { editions, writing } from '../data/content';

const repoPath = (url) => url.replace(/^https?:\/\//, '');

// Public, MIT-licensed editions of the private platforms, and the technical notes written from them. The private platforms'
// showcase cards sit just above this block (Showcase.jsx); these are the repositories whose source anyone can read.
const Editions = () => (
    <Reveal id="editions" className="mt-4 md:mt-5">
        <div className="scope-dark relative clip rounded-3xl border border-line bg-paper p-6 text-ink shadow-lift md:p-10 xl:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="bg-dots absolute inset-0 opacity-40 fade-mask" />
                <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-2)/0.2),transparent)]" />
                <div className="absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.18),transparent)]" />
            </div>

            <div className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
                <div>
                    <p className="kicker mb-4">{editions.kicker}</p>
                    <h3 className="font-serif text-4xl leading-[1.06] md:text-5xl">{editions.title}</h3>
                </div>
                <p className="lede mt-4 max-w-xl lg:mt-0">{editions.summary}</p>
            </div>

            <ul className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {editions.links.map(({ name, kind, url, note, facts }, i) => (
                    <li key={kind} className={i === editions.links.length - 1 && editions.links.length % 3 === 2 ? 'lg:col-span-2' : ''}>
                        <article className="spot group flex h-full flex-col rounded-2xl border border-line bg-panel/70 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/50">
                            <div className="flex items-center justify-between">
                                <span className="rounded-md border border-accent/40 bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-accent">{kind}</span>
                                <Icon name="github" size={20} className="text-muted transition-colors group-hover:text-ink" />
                            </div>
                            <h4 className="mt-6 font-serif text-3xl leading-[1.1]">{name}</h4>
                            <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{note}</p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                                {facts.map((fact) => (
                                    <li key={fact} className="rounded-full border border-line bg-sunken/70 px-3 py-1 font-mono text-[0.68rem] tracking-wide text-muted">
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4 truncate font-mono text-[0.7rem] text-muted">{repoPath(url)}</p>
                            <div className="mt-4 flex flex-wrap gap-2.5">
                                <a href={url} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2.5">
                                    <Icon name="github" size={15} />
                                    Read the source
                                    <span className="sr-only"> of {kind} (opens in a new tab)</span>
                                </a>
                            </div>
                        </article>
                    </li>
                ))}
            </ul>

            <div className="relative mt-12 border-t border-line pt-10">
                <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
                    <h4 className="font-serif text-3xl leading-[1.1] md:text-4xl">{writing.title}</h4>
                    <p className="mt-3 max-w-xl text-[0.97rem] leading-[1.7] text-muted lg:mt-0">{writing.summary}</p>
                </div>
                <ul className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {writing.links.map(({ title, url, note }) => (
                        <li key={url}>
                            <a
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                className="spot group flex h-full flex-col rounded-2xl border border-line bg-panel/70 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/50"
                            >
                                <h5 className="font-serif text-2xl leading-[1.2]">{title}</h5>
                                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-muted">{note}</p>
                                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                                    Read the note
                                    <Icon name="arrowUpRight" size={14} />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </Reveal>
);

export default Editions;
