import React, { useEffect, useRef } from 'react'
import {NewsletterList} from "../content/NewsletterList";
import {NewsList} from "../content/NewsList";
import '../content/styles/Newsletter.scss'
import './TeamApps.css'
import './Newsletter.css'

// the first page of a newsletter, or its title if there is no cover picture
function Cover({title, cover}) {
    return cover
        ? <img src={cover} alt={title + " newsletter cover"} />
        : <span className="nl-cover__blank" aria-hidden="true"><small>Solar Gators</small>{title}</span>
}

// the newest newsletter, large
function Latest({title, description, pdf, cover}) {
    return (
        <article className="nl-latest">
            <a className="nl-cover" href={pdf} target="_blank" rel="noopener noreferrer" aria-label={"Read the " + title + " newsletter"}>
                <Cover title={title} cover={cover} />
            </a>
            <div className="nl-latest__text">
                <p className="nl-tag">Latest issue</p>
                <h2 className="nl-latest__title">{title}</h2>
                <p className="nl-latest__blurb">{description}</p>
                <div className="nl-buttons">
                    <a className="nl-btn nl-btn--main" href={pdf} target="_blank" rel="noopener noreferrer">Read it</a>
                    <a className="nl-btn" href={pdf} download={"Solar Gators Newsletter " + title + ".pdf"}>Download PDF</a>
                </div>
            </div>
        </article>
    )
}

// an older newsletter, as a small card
function PastIssue({title, description, pdf, cover, index}) {
    return (
        <a className="ta-card nl-past" href={pdf} target="_blank" rel="noopener noreferrer" style={{ '--i': index }}>
            <span className="nl-cover"><Cover title={title} cover={cover} /></span>
            <h3 className="ta-card__name">{title}</h3>
            <p className="ta-card__text">{description}</p>
            <span className="ta-card__open">Read <i aria-hidden="true">↗</i></span>
        </a>
    )
}

// an article about the team on another website
function NewsCard({title, source, description, link, index}) {
    return (
        <a className="ta-card nl-news" href={link} target="_blank" rel="noopener noreferrer" style={{ '--i': index }}>
            <p className="nl-tag">{source}</p>
            <h3 className="ta-card__name">{title}</h3>
            <p className="ta-card__text">{description}</p>
            <span className="ta-card__open">Read <i aria-hidden="true">↗</i></span>
        </a>
    )
}

export default function Newsletter() {
    const heroRef = useRef(null);

    // hero parallax and the top menu hiding while scrolling down
    useEffect(() => {
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        let frame = null;
        let lastY = window.scrollY;

        const update = () => {
            frame = null;
            const hero = heroRef.current;
            if (hero && !reduce) {
                const y = Math.min(window.scrollY, window.innerHeight * 1.2);
                hero.style.setProperty('--py', (y * 0.22).toFixed(1) + 'px');
            }
        };

        const onScroll = () => {
            const y = window.scrollY;
            if (y <= 10) {
                document.body.classList.remove('nav-hidden');
            } else if (Math.abs(y - lastY) > 2) {
                document.body.classList.toggle('nav-hidden', y > lastY);
            }
            lastY = y;
            if (frame === null) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame !== null) cancelAnimationFrame(frame);
            document.body.classList.remove('nav-hidden');
        };
    }, []);

    // the first one in the list is the newest
    const [latest, ...past] = NewsletterList;

    return (
        <div className="ta-page nl-page">

            {/* ---------- Hero (same look as the Team Apps page) ---------- */}
            <header className="ta-hero" ref={heroRef}>
                <div className="ta-hero__bg newsletter-header-img" />
                <div className="ta-hero__inner">
                    <p className="ta-hero__eyebrow">University of Florida</p>
                    <h1 className="ta-hero__title">Newsletter</h1>
                </div>
                <div className="ta-hero__cue" aria-hidden="true">
                    <span>Scroll</span>
                    <i />
                </div>
            </header>

            {/* ---------- Blurb ---------- */}
            <section className="ta-intro">
                <p>
                    What we have been building, racing, and planning, straight from the team.
                </p>
            </section>

            {/* ---------- Newsletters - to add one, edit src/content/NewsletterList.js ---------- */}
            <section className="ta-sec">
                {latest && <Latest {...latest} />}

                {past.length > 0 && (
                    <>
                        <h2 className="nl-past__title">Past newsletters</h2>
                        <div className="ta-grid">
                            {past.map((n, i) => <PastIssue key={n.title} {...n} index={i} />)}
                        </div>
                    </>
                )}

                {/* ---------- Articles about us - to add one, edit src/content/NewsList.js ---------- */}
                {NewsList.length > 0 && (
                    <>
                        <h2 className="nl-past__title">In the news</h2>
                        <div className="ta-grid">
                            {NewsList.map((n, i) => <NewsCard key={n.link} {...n} index={i} />)}
                        </div>
                    </>
                )}
            </section>
        </div>
    )
}
