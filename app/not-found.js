import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-state">
      <p className="eyebrow">404</p>
      <h1>This page wandered into the forest</h1>
      <p>The product or page you are looking for does not exist.</p>
      <Link className="button primary" href="/shop">
        Back to the shop
      </Link>
    </div>
  );
}
