import { useParams } from 'react-router-dom';
import { Chip, Cta, Meta, Parallax, SectionHead } from '../components/ui.jsx';
import { NewsCard } from '../components/sections.jsx';
import { RichText } from '../components/RichText.jsx';
import news from '../data/news.json';
import NotFound from './NotFound.jsx';

export default function Article() {
  const { slug } = useParams();
  const post = news.find((n) => n.slug === slug);
  if (!post) return <NotFound />;
  const first = post.body.find(([t]) => t === 'p');
  return (
    <main key={slug}>
      <Meta title={`${post.title} — Luneo Interior Design Studio`} description={first?.[1].replace(/<[^>]+>/g, '').slice(0, 155)} />
      <section className="page-hero">
        <div className="page-top article-top">
          <div className="page-title">
            <Chip>{post.category}</Chip>
            <h1 className="h2">{post.title}</h1>
          </div>
          <div className="fact-wrap">
            <hr />
            <div className="byline">
              <div className="author">
                <img src={post.author.image} alt="" />
                <div>
                  <p className="label muted">Written By</p>
                  <p className="large">
                    <span>{post.author.name}</span>
                    <i className="dot" />
                    <span>{post.author.role}</span>
                  </p>
                </div>
              </div>
              <div>
                <p className="label muted">Published</p>
                <p className="large">{post.published}</p>
              </div>
              <div>
                <p className="label muted">Read Time</p>
                <p className="large">{post.readTime}</p>
              </div>
            </div>
          </div>
        </div>
        <Parallax className="hero-img" src={post.hero[0]} alt={post.hero[1]} eager />
      </section>
      <section className="article-body">
        <RichText body={post.body} />
      </section>
      <section className="sec recent">
        <SectionHead
          title="Recent News"
          num="01"
          text="Ideas, stories, and perspectives from Luneo — exploring interiors, materials, and the details that shape the way we live."
        />
        <div className="nrow">
          {post.recent.map((s) => (
            <NewsCard key={s} post={news.find((n) => n.slug === s)} />
          ))}
        </div>
      </section>
      <Cta num="02" />
    </main>
  );
}
