import Link from "next/link";
import Header from "@/components/Header";
import ServiceGrid from "@/components/ServiceGrid";
import { categories, services } from "@/data/services";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container">
        <section className="hero">
          <div className="eyebrow">A marketplace for creative talent</div>
          <h1>Your talent deserves a global stage.</h1>
          <p>Discover creative professionals, find the right service and bring your next idea to life — all in one place.</p>
          <form className="searchbar" action="/explore">
            <input name="q" aria-label="Search services" placeholder="What creative service do you need?" />
            <button className="btn btn-primary" type="submit">Find a service</button>
          </form>
          <div className="hero-note">Explore design, video, music, writing and photography services.</div>
        </section>

        <section className="section">
          <div className="section-head">
            <div><h2>Explore creative categories</h2><p className="subtext">Find the skills you need for your next project.</p></div>
            <Link className="btn btn-outline" href="/explore">View all services</Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link className="category-card" href={`/explore?category=${encodeURIComponent(category.name)}`} key={category.name}>
                <div className="category-icon">{category.icon}</div>
                <strong>{category.name}</strong>
                <small>{category.detail}</small>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" style={{paddingTop: 0}}>
          <div className="section-head">
            <div><h2>Services to inspire you</h2><p className="subtext">A preview of the creative services KreaLink will bring together.</p></div>
            <Link className="btn btn-outline" href="/explore">Explore marketplace</Link>
          </div>
          <ServiceGrid items={services.slice(0, 3)} />
        </section>

        <section className="cta" id="how-it-works">
          <div><h2>Have a skill worth sharing?</h2><p className="subtext">Create a profile, showcase your work and connect with people looking for your talent.</p></div>
          <Link className="btn btn-primary" href="/become-a-seller">Start selling</Link>
        </section>
      </main>
      <footer className="footer"><div className="container footer-row"><div><div className="brand" style={{color:"white"}}>KreaLink<span>.</span></div><p>Talent deserves a marketplace.</p></div><p>© {new Date().getFullYear()} KreaLink · Early product prototype</p></div></footer>
    </>
  );
}