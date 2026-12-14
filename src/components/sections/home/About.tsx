import { Counter } from '@/components/ui/Counter';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { FramedImage } from '@/components/ui/FramedImage';
import { Icon } from '@/components/ui/Icon';
import { aboutCopy, aboutFeatures, aboutStats } from '@/data/home';

export const aboutPhotos = {
  left: (
    <FramedImage
      src="/images/about/about-learner.webp"
      alt="Learner studying online with headphones and a notebook"
      frame={[95, 2100, 562, 541]}
      box={[95, 2100, 562, 541]}
      sizes="(max-width: 900px) 100vw, 562px"
    />
  ),
  right: (
    <FramedImage
      src="/images/about/about-video.webp"
      alt="Still from the DSU Online introduction video: the Dayananda Sagar University campus"
      frame={[1424, 2098, 400, 538]}
      box={[1424, 2098, 400, 538]}
      sizes="(max-width: 900px) 100vw, 400px"
    />
  ),
};
import type { ReactNode } from 'react';
import { PlayInPlace } from './PlayInPlace';
import s from './About.module.scss';

/** The home 'About DSU Online' block; reused on /about with its own copy and photos. */
export function AboutBand({ title, copy, left, right, href = '/about', cta = 'Know More', play = true, id, after }: { after?: readonly string[]; title: ReactNode; copy: readonly string[]; left: ReactNode; right: ReactNode; href?: string; cta?: string; play?: boolean; id?: string }) {
  return (
    <section className={s.about} id={id}>
      <div className={s.inner}>
        <header className={s.head}>
          <div>
            <p className={s.eyebrow}>About DSU Online</p>
            <h2>{title}</h2>
          </div>
          <dl className={s.stats}>
            {aboutStats.map((st) => (
              <div key={st.label}>
                <dt>
                  <Counter to={Number(st.value)} />
                  <span>+</span>
                </dt>
                <dd>{st.label}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className={s.grid}>
          <div className={`${s.photo} ${s.left}`}>{left}</div>

          <div className={s.mid}>
            <div className={s.copy}>
              {copy.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ul className={s.features}>
              {aboutFeatures.map((f) => (
                <li key={f.icon}>
                  <span className={s.fi}>
                    <Icon name={f.icon} />
                  </span>
                  <span>
                    {f.label[0]}
                    <br />
                    {f.label[1]}
                  </span>
                </li>
              ))}
            </ul>

            <ArrowLink href={href} className={s.more}>
              {cta}
              {cta === 'Know More' && <span className="sr-only"> about DSU Online</span>}
            </ArrowLink>
          </div>

          <div className={`${s.photo} ${s.right}`}>
            {right}
            {play && <PlayInPlace />}
          </div>
        </div>
        {after && after.length > 0 && (
          <div className={s.after}>
            {after.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function About() {
  return (
    <AboutBand
      id="about"
      title={
        <>
          DSU Online
          <br />
          Programs with Added Value
        </>
      }
      copy={aboutCopy}
      left={
        <FramedImage
          src="/images/about/about-learner.webp"
          alt="Learner studying online with headphones and a notebook"
          frame={[95, 2100, 562, 541]}
          box={[95, 2100, 562, 541]}
          sizes="(max-width: 900px) 100vw, 562px"
        />
      }
      right={
        <FramedImage
          src="/images/about/about-video.webp"
          alt="Still from the DSU Online introduction video: the Dayananda Sagar University campus"
          frame={[1424, 2098, 400, 538]}
          box={[1424, 2098, 400, 538]}
          sizes="(max-width: 900px) 100vw, 400px"
        />
      }
    />
  );
}
