import Head from "next/head";
import styled from "styled-components";
import BlockMembers from "../components/BlockMembers";

const SITE = "https://www.detroitpotshop.net";
const EMAIL = "Sydni.Oliver.Pottery@gmail.com";
const PHONE = "248-961-6004";
const PHONE_HREF = "tel:+12489616004";

const DESCRIPTION =
  "Detroit Pot Shop is Sydni Oliver’s ceramic studio, listed at the Russell Industrial Center as Pot Shop / Ceramic Studio, Building 2, unit 2-211A. Ceramic artist and art educator.";

const Page = styled.main`
  min-height: 100vh;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
  padding: 18px 0;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #1c1410;

  img {
    width: 42px;
    height: auto;
  }
`;

const BrandText = styled.span`
  display: block;
`;

const BrandName = styled.strong`
  display: block;
  font-family: var(--font-display), serif;
  font-weight: 600;
  font-size: 1.25rem;
  letter-spacing: -0.03em;
  line-height: 1;
`;

const BrandKicker = styled.span`
  display: block;
  margin-top: 3px;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6d5848;
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 14px 18px;
  font-size: 0.98rem;
  font-weight: 600;

  a {
    text-decoration: none;
  }

  a:hover {
    color: #8f4e32;
  }
`;

const Hero = styled.section`
  position: relative;
  min-height: 72vh;
  display: flex;
  align-items: flex-end;
  background: #d7e3d4 url("/photos/glaze.jpg") center/cover no-repeat;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(28, 20, 16, 0.05) 10%, rgba(28, 20, 16, 0.72) 100%);
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
  padding: 72px 0 42px;
  color: #f6f1e8;
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.78rem;
  font-weight: 700;
  color: #f0d2b4;
`;

const HeroTitle = styled.h1`
  margin: 0;
  max-width: 12ch;
  font-family: var(--font-display), serif;
  font-weight: 600;
  font-size: clamp(3rem, 8vw, 5.6rem);
  line-height: 0.9;
  letter-spacing: -0.04em;
`;

const HeroLine = styled.p`
  margin: 16px 0 0;
  max-width: 28rem;
  font-size: 1.2rem;
  line-height: 1.35;
`;

const Wrap = styled.div`
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
`;

const About = styled.section`
  padding: 64px 0 20px;
  display: grid;
  gap: 28px;

  @media (min-width: 860px) {
    grid-template-columns: 0.9fr 1.15fr;
    align-items: start;
  }
`;

const Portrait = styled.figure`
  margin: 0;

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 6px;
  }

  figcaption {
    margin-top: 8px;
    color: #6d5848;
    font-size: 0.92rem;
  }
`;

const AboutTitle = styled.h2`
  margin: 0 0 12px;
  font-family: var(--font-display), serif;
  font-weight: 600;
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.04em;
`;

const Lockup = styled.img`
  display: block;
  width: min(100%, 520px);
  height: auto;
  margin: 0 0 18px;
`;

const Prose = styled.div`
  font-size: 1.12rem;
  line-height: 1.55;

  p {
    margin: 0 0 1rem;
  }

  h3 {
    margin: 1.4rem 0 0.6rem;
    font-family: var(--font-display), serif;
    font-size: 1.35rem;
    font-weight: 600;
  }
`;

const Quote = styled.blockquote`
  margin: 8px 0 0;
  padding: 0;
  font-family: var(--font-display), serif;
  font-size: clamp(1.35rem, 2.6vw, 1.8rem);
  line-height: 1.25;
  letter-spacing: -0.03em;
  color: #8f4e32;
`;

const Gallery = styled.section`
  padding: 36px 0 8px;
`;

const SectionHead = styled.div`
  margin-bottom: 16px;

  h2 {
    margin: 0;
    font-family: var(--font-display), serif;
    font-size: clamp(2rem, 4vw, 2.8rem);
    letter-spacing: -0.04em;
  }

  p {
    margin: 8px 0 0;
    max-width: 62ch;
    color: #4a3b32;
    font-size: 1.05rem;
    line-height: 1.45;
  }
`;

const Grid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: 1fr;

  @media (min-width: 720px) {
    grid-template-columns: 1.15fr 0.85fr;
  }
`;

const Mosaic = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: 1fr 1fr;

  @media (min-width: 900px) {
    grid-template-columns: 1.2fr 1fr 1fr;
  }
`;

const Shot = styled.figure`
  margin: 0;
  background: #e7e0d4;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    aspect-ratio: 1;
  }

  figcaption {
    padding: 10px 12px 14px;
    color: #4a3b32;
    font-size: 0.92rem;
    line-height: 1.35;
  }
`;

const Wide = styled(Shot)`
  @media (min-width: 900px) {
    grid-column: span 1;
  }

  img {
    aspect-ratio: 4 / 5;
  }
`;

const Titles = styled.ul`
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  li {
    padding: 6px 10px;
    border: 1px solid rgba(28, 20, 16, 0.16);
    border-radius: 999px;
    font-size: 0.92rem;
  }
`;

const Visit = styled.section`
  padding: 48px 0 12px;
  display: grid;
  gap: 22px;

  @media (min-width: 800px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Address = styled.address`
  font-style: normal;
  font-size: 1.15rem;
  line-height: 1.5;
  overflow-wrap: anywhere;

  a {
    color: #8f4e32;
    font-weight: 700;
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-content: start;

  a {
    display: inline-block;
    padding: 10px 14px;
    border: 1px solid rgba(28, 20, 16, 0.18);
    border-radius: 999px;
    text-decoration: none;
    font-weight: 700;
    background: #fffdf8;
  }

  a:hover {
    border-color: #8f4e32;
    color: #8f4e32;
  }
`;

const Foot = styled.footer`
  margin-top: 36px;
  background: #1c1410;
  color: #f6f1e8;
  padding: 36px 16px 48px;
`;

const Fine = styled.p`
  width: min(720px, 100%);
  margin: 22px auto 0;
  color: #d9cfc3;
  font-size: 0.95rem;
  line-height: 1.5;
  text-align: center;

  a {
    color: #f0d2b4;
  }
`;

const works = [
  {
    src: "/photos/shell.jpg",
    alt: "A wide ceramic vessel with a torn rim, concentric carved spirals, and a pale green interior, from the Detroit Pot Shop pottery gallery",
    caption: "Pottery gallery",
  },
  {
    src: "/photos/log.jpg",
    alt: "A ceramic vessel textured like a cut log, with a green glazed opening and a lid set beside it, from the Detroit Pot Shop pottery gallery",
    caption: "Pottery gallery",
  },
  {
    src: "/photos/jar.jpg",
    alt: "Close view of a cobalt blue lidded ceramic jar with two curved handles, from the Detroit Pot Shop pottery gallery",
    caption: "Pottery gallery",
  },
  {
    src: "/photos/pitchers.jpg",
    alt: "Glazed ceramic forms with flared, leaf-like rims in purple and green, from the Detroit Pot Shop sculpture gallery",
    caption: "Sculpture gallery",
  },
  {
    src: "/photos/wall.jpg",
    alt: "A dark spiral ceramic sculpture with green pointed forms, mounted on a wooden wall, from the Detroit Pot Shop sculpture gallery",
    caption: "Sculpture gallery",
  },
  {
    src: "/photos/garage.jpg",
    alt: "A ceramic piece mounted on a raised garage door inside a concrete garage, from the Detroit Pot Shop sculpture gallery",
    caption: "Sculpture gallery",
  },
];

const sculptureTitles = [
  "Inner Walls",
  "Sacrum",
  "Spine Tea Cups",
  "Plant Organism",
  "Coffin Slug",
  "Water Pods",
  "Bug Boy",
  "Garage Takeover",
];

export default function Home() {
  return (
    <Page>
      <Head>
        <title>Detroit Pot Shop | Ceramic Studio</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="icon" href="/logo.png" />
        <meta property="og:title" content="Detroit Pot Shop" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="/photos/shell.jpg" />
      </Head>
      <Header>
        <Brand href="#top">
          <img src="/logo.png" alt="" width={42} height={62} />
          <BrandText>
            <BrandName>Detroit Pot Shop</BrandName>
            <BrandKicker>Ceramic studio</BrandKicker>
          </BrandText>
        </Brand>
        <Nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#visit">Visit</a>
        </Nav>
      </Header>
      <Hero id="top">
        <HeroCopy>
          <Eyebrow>Russell Industrial Center · Building 2 · 2-211A</Eyebrow>
          <HeroTitle>Detroit Pot Shop</HeroTitle>
          <HeroLine>
            Ceramic artist and art educator.
            <br />
            Sydni Oliver
          </HeroLine>
        </HeroCopy>
      </Hero>
      <Wrap>
        <About id="about">
          <Portrait>
            <img
              src="/photos/portrait.jpg"
              alt="Portrait of Sydni Oliver, published on the Detroit Pot Shop about page"
            />
            <figcaption>Portrait from the studio about page.</figcaption>
          </Portrait>
          <Prose>
            <Lockup src="/wordmark.png" alt="Sydni Emilia Oliver" />
            <AboutTitle>About</AboutTitle>
            <p>
              The Russell Industrial Center directory lists this studio as Pot Shop / Ceramic
              Studio, Building 2, unit 2-211A. The studio site introduces it as Detroit Pot Shop.
            </p>
            <p>
              Sydni Oliver was born and raised in Michigan. Her passion for ceramics blossomed
              during high school where her teacher at the time unknowingly had a huge impact on her
              future.
            </p>
            <p>
              She decided to ditch her career path defined by society and go to art school instead.
            </p>
            <p>
              She’s currently working as an artist and educator, a choice that has brought her
              nothing but happiness.
            </p>
            <p>
              Her résumé, linked from that about page, lists a BFA in Crafts &amp; Material Studies
              and Michigan K–12 visual arts teacher certification from the College for Creative
              Studies in Detroit, 2016–2020.
            </p>
            <h3>Artist statement</h3>
            <p>As an artist, it is important to leave my mark to be discovered.</p>
            <p>What motivates me is the collaboration between the clay and my surroundings.</p>
            <p>
              The sporadic yet inevitable acts of nature provide a precedence for my work; the
              ceaseless rippling of water, slow formation of rocks and trees, the continual
              deterioration and rebuilding of the city around me.
            </p>
            <p>
              My body of work focuses on the overlooked details of nature, it opens doors for
              scenarios to be created. Bringing detail to the unknown parts of ourselves.
            </p>
            <p>Discovery of us through research of anatomy, biology, and art.</p>
            <Quote>
              “Art is the bridge between people and their environment. As an educator I get to
              facilitate those connections.”
            </Quote>
          </Prose>
        </About>
        <Gallery id="work">
          <SectionHead>
            <h2>Work</h2>
            <p>
              Photographs from the Pottery and Sculpture galleries on detroitpotshop.net. The
              sculpture page titles these works:
            </p>
          </SectionHead>
          <Titles>
            {sculptureTitles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </Titles>
          <Mosaic style={{ marginTop: 16 }}>
            {works.map((work) => (
              <Wide key={work.src}>
                <img src={work.src} alt={work.alt} />
                <figcaption>{work.caption}</figcaption>
              </Wide>
            ))}
          </Mosaic>
          <Grid style={{ marginTop: 12 }}>
            <Shot>
              <img
                src="/photos/glaze.jpg"
                alt="Close view of a crackled green glaze with vertical ribs"
              />
              <figcaption>Glaze detail from the studio homepage.</figcaption>
            </Shot>
            <Shot>
              <img
                src="/photos/surface.jpg"
                alt="Close view of a pale green ceramic surface carved with bark-like lines and dark speckles"
              />
              <figcaption>Surface from the studio about page.</figcaption>
            </Shot>
          </Grid>
        </Gallery>
        <Visit id="visit">
          <div>
            <SectionHead>
              <h2>Visit</h2>
              <p>Russell Industrial Center, Detroit.</p>
            </SectionHead>
            <Address>
              Detroit Pot Shop
              <br />
              Pot Shop / Ceramic Studio
              <br />
              1600 Clay Street
              <br />
              Building 2, unit 2-211A
              <br />
              Detroit, MI 48211
              <br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              <a href={PHONE_HREF}>{PHONE}</a>
            </Address>
          </div>
          <Links>
            <a href={`${SITE}/pottery-1`}>Pottery</a>
            <a href={`${SITE}/sculpture`}>Sculpture</a>
            <a href={`${SITE}/education`}>Education</a>
            <a href={`${SITE}/about`}>About on the original site</a>
            <a href={`${SITE}/_files/ugd/bbbe63_4a550f4ed27f419ba5b94c25dd023db3.pdf`}>Résumé</a>
            <a href="https://www.instagram.com/sydni.oliver.pottery/">Instagram</a>
            <a href="https://www.instagram.com/sydni.oliver.ceramics/">Instagram, ceramics</a>
            <a href="https://www.facebook.com/Detroit-Pot-Shop-252037558826024/">Facebook</a>
            <a href="https://linktr.ee/crpots">Directory Linktree</a>
          </Links>
        </Visit>
      </Wrap>
      <Foot>
        <BlockMembers current="pot-shop" />
        <Fine>
          Photographs, the monogram, and the name lockup are from{" "}
          <a href={SITE}>detroitpotshop.net</a>. The Russell directory lists this studio as Pot
          Shop / Ceramic Studio and links to linktr.ee/crpots. The phone number is the one printed
          on the résumé linked from the about page.
        </Fine>
      </Foot>
    </Page>
  );
}
