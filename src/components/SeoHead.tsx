import { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/business';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: { question: string; answer: string }[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  breadcrumbs,
  faqs,
  serviceSchema,
  noIndex = false,
}: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath === '/' ? '/' : canonicalPath.endsWith('/') ? canonicalPath : `${canonicalPath}/`;
    const canonicalUrl = `${BUSINESS_INFO.websiteUrl}${normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BUSINESS_INFO.displayName);
    upsertMeta('property', 'og:locale', 'en_AU');

    let linkCanonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    // Structured data JSON-LD
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'FinancialService',
        '@id': `${BUSINESS_INFO.websiteUrl}/#organization`,
        name: BUSINESS_INFO.displayName,
        url: BUSINESS_INFO.websiteUrl,
        telephone: BUSINESS_INFO.phoneDisplay,
        email: BUSINESS_INFO.email,
        founder: {
          '@type': 'Person',
          name: BUSINESS_INFO.principalFullName,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Denham Court',
          addressRegion: 'NSW',
          postalCode: '2565',
          addressCountry: 'AU',
        },
        areaServed: [
          'Denham Court',
          'Liverpool',
          'Campbelltown',
          'Leppington',
          'Ingleburn',
          'Edmondson Park',
          'Camden',
          'South-West Sydney',
          'Sydney',
          'Australia',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '17:00',
          },
        ],
        sameAs: [
          BUSINESS_INFO.social.facebook,
          BUSINESS_INFO.social.linkedin,
          BUSINESS_INFO.social.instagram,
        ],
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${BUSINESS_INFO.websiteUrl}${item.path}`,
        })),
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.serviceType,
        provider: {
          '@id': `${BUSINESS_INFO.websiteUrl}/#organization`,
        },
        areaServed: 'Australia',
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    let scriptEl = document.getElementById('hardee-structured-data') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'hardee-structured-data';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, canonicalPath, breadcrumbs, faqs, serviceSchema, noIndex]);

  return null;
}
