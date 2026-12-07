import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><div><p className="kicker">Page not found</p><h1>404</h1><p>This page may have moved when the site was updated.</p><Link className="button" href="/">Go to the home page</Link></div></section>;
}
