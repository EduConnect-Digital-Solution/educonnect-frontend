import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { PublicLayout } from '@/components/marketing/layout/public-layout';

export const NotFoundPage = () => {
    return (
        <PublicLayout title="Page Not Found">
            <section className="page-hero page-hero--center not-found">
                <div className="container">
                    <div className="error-code" aria-hidden="true">404</div>
                    <p className="eyebrow">Error 404</p>
                    <h1 className="page-title">Page Not Found</h1>
                    <p className="page-lede">
                        We couldn't find the page you're looking for. It might have been moved, deleted, or perhaps the URL was entered incorrectly. Let us help you get back on track.
                    </p>
                    <div className="not-found-actions">
                        <Link className="btn btn-primary btn-lg" to="/">
                            <Home className="icon" aria-hidden="true" />
                            Back to Home
                        </Link>
                        <Link className="btn btn-secondary btn-lg" to="/contact">
                            Contact us
                            <ArrowRight className="icon" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};
