import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { pageDetails, pageUrl, siteName, siteOrigin, type PageName } from './page-details';
import SiteRuntime from './site-runtime';

const socialImage = {
  url: new URL('/og.png', siteOrigin),
  width: 1200,
  height: 630,
  alt: 'NovAtom Labs social preview',
};

export function pageMetadata(name: PageName): Metadata {
  const page = pageDetails[name];
  const canonical = pageUrl(name);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName,
      url: canonical,
      title: page.openGraphTitle,
      description: page.openGraphDescription,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.openGraphTitle,
      description: page.openGraphDescription,
      images: [socialImage],
    },
  };
}

function structuredData(name: PageName): string {
  const homeUrl = pageUrl('home');
  const organizationId = `${homeUrl}#organization`;
  let graph;

  if (name === 'home') {
    graph = [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteName,
        url: homeUrl,
        logo: {
          '@type': 'ImageObject',
          url: new URL('/novatom-labs-logo.png', siteOrigin).href,
          width: 1024,
          height: 1024,
        },
        description: pageDetails.home.description,
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        name: siteName,
        url: homeUrl,
        publisher: { '@id': organizationId },
      },
    ];
  } else if (name === 'nexcon' || name === 'kronig') {
    graph = [{
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Products', item: pageUrl('products') },
        { '@type': 'ListItem', position: 2, name: name === 'nexcon' ? 'NexCon-03' : 'Kronig', item: pageUrl(name) },
      ],
    }];
  } else {
    return '';
  }

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

function fragment(file: string): string {
  return readFileSync(join(process.cwd(), 'partials', file), 'utf8')
    .replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (_, include: string) => fragment(include));
}

const noScriptStyle = '.loop-track,.ledger-track,.space{height:auto!important}.loop-sticky,.ledger-sticky,.space-inner{position:static!important;height:auto!important}.step-body{grid-template-rows:1fr!important}.step{opacity:1!important}#gl,.wipe{display:none!important}';

export function SitePage({ name }: { name: PageName }) {
  // The canvas director and page transitions own this markup after hydration.
  return (
    <div className="site-document" suppressHydrationWarning>
      <noscript><style>{noScriptStyle}</style></noscript>
      <div className="site-fragment" dangerouslySetInnerHTML={{ __html: fragment('chrome.html') }} />
      <div className="site-fragment" dangerouslySetInnerHTML={{
        __html: `<main id="main" data-page="${name}">${fragment(`pages/${name}.html`)}${structuredData(name)}</main>`,
      }} />
      <div className="site-fragment" dangerouslySetInnerHTML={{ __html: fragment('footer.html') }} />
      <SiteRuntime />
    </div>
  );
}
