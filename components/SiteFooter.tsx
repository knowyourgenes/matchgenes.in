export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="contact">
      <div className="max-w-7xl mx-auto px-4 py-0">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div className="order-2 sm:order-1">© {year} MatchGenes. All rights reserved.</div>
          <div className="footer__socials order-1 sm:order-2">
            <a href="https://www.instagram.com/knowyourgenes">Instagram</a>
            <a href="https://linkedin.com/company/knowyourgenes">LinkedIn</a>
            <a href="https://www.youtube.com/@knowyourgenes_official">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
