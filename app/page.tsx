import Image from "next/image";
import { LuArrowUp, LuBookOpen, LuCamera, LuFeather, LuMail, LuMapPin, LuNewspaper } from "react-icons/lu";
import { SiGithub, SiOrcid } from "react-icons/si";
import { Navigation } from "./navigation";
import { Gallery } from "./gallery";
import { photos } from "./photos";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <section className="masthead" id="about" aria-labelledby="name">
          <Image className="landscape" src="./mountains.webp" alt="" width={2172} height={724} priority />
          <div className="wrap identity">
            <Image className="portrait" src="./profile.jpg" alt="Portrait of Yuzheng Dong"
              width={1280} height={1280} priority />
            <div className="intro">
              <h1 id="name">Yuzheng Dong <span lang="zh-Hans">(董雨铮)</span></h1>
              <p className="role">Ph.D. Student</p>
              <p>Institute of Statistics and Big Data<br />Renmin University of China</p>
              <p className="location"><LuMapPin aria-hidden="true" /> Beijing, China</p>
              <div className="contact">
                <a href="mailto:dongyz0514@ruc.edu.cn" title="dongyz0514@ruc.edu.cn">
                  <LuMail aria-hidden="true" /> Email
                </a>
                <a href="https://orcid.org/0000-0003-1947-5893" target="_blank"
                  rel="me noreferrer" title="0000-0003-1947-5893">
                  <SiOrcid aria-hidden="true" /> ORCID
                </a>
                <a href="https://github.com/yuzheng0514-rgb" target="_blank" rel="me noreferrer">
                  <SiGithub aria-hidden="true" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap content">
          <section className="bio" aria-labelledby="about-heading">
            <h2 id="about-heading"><LuFeather aria-hidden="true" />About Me</h2>
            <p>
              I am a second-year Ph.D. student at the{" "}
              <a href="https://isbd.ruc.edu.cn/" target="_blank" rel="noreferrer">Institute of Statistics and Big Data</a>,
              Renmin University of China, where I am fortunate to be advised by{" "}
              <a href="https://cheng-bdal.github.io/" target="_blank" rel="noreferrer">Dr. Cheng Meng</a>.
              I received my B.S. degree from the{" "}
              <a href="https://math.bnu.edu.cn" target="_blank" rel="noreferrer">School of Mathematical Sciences, Beijing Normal University</a>{" "}
              in 2025.
            </p>
            <p>
              My research interests include <strong>optimal transport</strong>, <strong>data subsampling</strong>,
              and <strong>time series</strong>. I aim to develop computationally efficient statistical
              methods for large datasets, especially when distributions shift or observations depend on one another over time.
            </p>
            <p>
              I welcome questions and ideas for collaboration. You can reach me at{" "}
              <a href="mailto:dongyz0514@ruc.edu.cn">dongyz0514@ruc.edu.cn</a>.
            </p>
          </section>

          <section id="publications" aria-labelledby="publications-heading">
            <h2 id="publications-heading"><LuBookOpen aria-hidden="true" />Publications</h2>
            <p className="muted">Publications will be listed here as they become available.</p>
          </section>

          <section id="news" aria-labelledby="news-heading">
            <h2 id="news-heading"><LuNewspaper aria-hidden="true" />News</h2>
            <p className="news-item">
              <time dateTime="2026-07">Jul 2026</time>
              <span>I launched my academic homepage.</span>
            </p>
          </section>

          <section id="photos" aria-labelledby="photos-heading">
            <h2 id="photos-heading"><LuCamera aria-hidden="true" />Life in Photos</h2>
            {photos.length ? <Gallery photos={photos} /> : (
              <div className="album-intro">
                <Image src="./camera.webp" alt="" width={496} height={331} />
                <p>Snapshots from life outside research, coming soon.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="wrap">
        <p>© 2026 Yuzheng Dong <span>·</span> Inspired by <a href="https://github.com/alshedivat/al-folio">al-folio</a> <span>·</span> Hosted on <a href="https://pages.github.com/">GitHub Pages</a></p>
        <a href="#about" className="back-top">Back to top <LuArrowUp aria-hidden="true" /></a>
      </footer>
    </>
  );
}
