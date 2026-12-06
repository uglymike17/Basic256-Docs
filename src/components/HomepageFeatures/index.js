import clsx from 'clsx';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Introduction to BASIC256',
    img: 'img/wiki/bitbot_reading.png',
    link: '/introduction',
    description: (
      <>
        What BASIC256 is, what is new in it, and how to run it in a browser,
        on the desktop or from the command line.
      </>
    ),
  },
  {
    title: 'A 600+ page free textbook!',
    img: 'img/wiki/book_cover.png',
    link: 'https://basic256.org/book/',
    description: (
      <>
        <em>A guide to BASIC256</em> teaches programming step by step, from
        your first PRINT to games, sound, sprites and modules, with 245
        example programs. Download it free, whole or chapter by chapter.
        Now also in Spanish:{' '}
        <Link to="https://drive.google.com/file/d/1mKGnTx6lptpwbg97s19CwSof9tH8Q7Ei/view?usp=drive_link">
          <em>Una Guía para BASIC256</em>
        </Link>.
      </>
    ),
  },
  {
    title: 'In Your Language',
    img: 'img/wiki/jmreneau_mobius.png',
    link: '/docs/languages',
    description: (
      <>
        Every page in English, Dutch, French, German, Hindi, Italian,
        Portuguese and Spanish, with Russian under way. Press F1 in the IDE
        to open help in the language the IDE is shown in.
      </>
    ),
  },
];

function Feature({img, title, link, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {link ? (
          <Link to={link}>
            <img className={styles.featureSvg} src={useBaseUrl(img)} alt={title} />
          </Link>
        ) : (
          <img className={styles.featureSvg} src={useBaseUrl(img)} alt={title} />
        )}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{link ? <Link to={link}>{title}</Link> : title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
