import { projectsData } from '../../../lib/projectsData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Carousel from './Carousel';
import styles from './project.module.css';

const renderParagraphs = (content) => {
  const paragraphs = Array.isArray(content) ? content : [content];
  return paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>);
};

const getCloudinaryMp4Fallback = (url) => {
  if (typeof url === 'string' && url.includes('res.cloudinary.com') && /\.mov(\?.*)?$/i.test(url)) {
    return url.replace(/\.mov(\?.*)?$/i, '.mp4$1');
  }
  return null;
};

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[projectIndex];

  if (!project) {
    return <div className={styles.notFound}>Projeto não encontrado</div>;
  }

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <main className={styles.main}>
      {/* Header Navigation */}
      <nav className={styles.nav}>
        <div className="container">
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={20} /> Voltar para Home
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>{project.title}</h1>
          <div className={styles.meta}>
            <span className={styles.tag}>{project.category}</span>
            <span className={styles.tag}>{project.role}</span>
            <span className={styles.tag}>{project.year}</span>
          </div>
        </div>
        <div className={styles.coverWrapper}>
          <Image 
            src={project.coverImage} 
            alt={project.title} 
            width={1920} 
            height={1080} 
            className={styles.coverImage}
            priority
          />
        </div>
      </header>

      {/* Narrative Section */}
      <section className={styles.narrative}>
        <div className="container">
          {project.context && (
            <div className={styles.textBlock}>
              <h2>Contexto</h2>
              {renderParagraphs(project.context)}
            </div>
          )}

          {project.problem && (
            <div className={styles.textBlock}>
              <h2>Problema</h2>
              {renderParagraphs(project.problem)}
            </div>
          )}

          {project.approach && (
            <div className={styles.textBlock}>
              <h2>Caminho para Solucionar</h2>
              {renderParagraphs(project.approach)}
            </div>
          )}

          {project.solution && (
            <div className={styles.textBlock}>
              <h2>Solução</h2>
              {typeof project.solution === 'string' || Array.isArray(project.solution) ? (
                renderParagraphs(project.solution)
              ) : (
                <>
                  {project.solution.intro && <p>{project.solution.intro}</p>}
                  {project.solution.items?.length > 0 && (
                    <ul className={styles.solutionList}>
                      {project.solution.items.map((item, idx) => (
                        <li key={idx} className={styles.solutionItem}>
                          <span className={styles.solutionArrow} aria-hidden="true">→</span>
                          <span className={styles.solutionItemText}>
                            <strong className={styles.solutionLabel}>{item.label}:</strong> {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {project.solution.closing && (
                    <p className={styles.solutionClosing}>{project.solution.closing}</p>
                  )}
                </>
              )}
            </div>
          )}

          {project.squad && (
            <div className={styles.textBlock}>
              <h2>Squad</h2>
              <p>{project.squad}</p>
            </div>
          )}
        </div>
      </section>

      {/* Media Gallery */}
      <section className={styles.gallery}>
        <div className={`container ${styles.galleryGrid}`}>
          {project.mediaBlocks ? project.mediaBlocks.map((block, idx) => {
            if (block.type === 'carousel') {
              return <Carousel key={idx} images={block.images} title={project.title} index={idx} />;
            }
            if (block.type === 'video') {
              return (
                <div key={idx} className={styles.videoGrid}>
                  {block.videos.map((vid, i) => {
                    const mp4Fallback = getCloudinaryMp4Fallback(vid);
                    return (
                      <div key={`vid-${i}`} className={styles.videoContainer}>
                        <video 
                          controls 
                          playsInline
                          className={styles.videoPlayer}
                          preload="metadata"
                        >
                          {mp4Fallback && <source src={mp4Fallback} type="video/mp4" />}
                          <source src={vid} />
                        </video>
                      </div>
                    );
                  })}
                </div>
              );
            }
            if (block.type === 'instagram') {
              return (
                <div key={idx} className={styles.instagramContainer}>
                  <iframe 
                    src={block.url}
                    className={styles.instagramIframe}
                    allowTransparency="true"
                    allowFullScreen={true}
                    scrolling="no"
                  />
                </div>
              );
            }
            if (block.type === 'image') {
              return (
                <div key={idx} className={styles.imageWrapper}>
                  <Image 
                    src={block.url} 
                    alt={`${project.title} block image`} 
                    width={1200} 
                    height={800} 
                    className={styles.galleryImage}
                    unoptimized
                  />
                </div>
              );
            }
            return null;
          }) : project.images?.map((img, idx) => (
            <div key={idx} className={styles.imageWrapper}>
              <Image 
                src={img} 
                alt={`${project.title} image ${idx + 1}`} 
                width={1200} 
                height={800} 
                className={styles.galleryImage}
                unoptimized
              />
            </div>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className={styles.results}>
        <div className="container">
          <div className={styles.resultsCard}>
            <h2>Resultado</h2>
            {project.results.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className={styles.resultsText}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className={styles.nextProject}>
        <div className="container">
          <p>Próximo Projeto</p>
          <Link href={`/projects/${nextProject.id}`} className={styles.nextLink}>
            <h2>{nextProject.title}</h2>
            <ArrowRight size={40} />
          </Link>
        </div>
      </section>
    </main>
  );
}
