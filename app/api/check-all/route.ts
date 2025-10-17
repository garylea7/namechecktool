import { NextRequest, NextResponse } from 'next/server';

const SOCIAL_PLATFORMS = [
  { name: 'Twitter', url: 'https://twitter.com/' },
  { name: 'Instagram', url: 'https://instagram.com/' },
  { name: 'TikTok', url: 'https://tiktok.com/@' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/' },
  { name: 'YouTube', url: 'https://youtube.com/@' },
  { name: 'Facebook', url: 'https://facebook.com/' },
  { name: 'GitHub', url: 'https://github.com/' },
  { name: 'Twitch', url: 'https://twitch.tv/' },
  { name: 'Reddit', url: 'https://reddit.com/u/' },
  { name: 'Pinterest', url: 'https://pinterest.com/' },
];

async function checkDomainAvailability(domain: string) {
  const extensions = ['.com', '.co.uk', '.ca'];
  const results = [];

  for (const ext of extensions) {
    try {
      const response = await fetch(`https://dns.google/resolve?name=${domain}${ext}`, {
        headers: { 'Accept': 'application/dns-json' }
      });
      const data = await response.json();
      results.push({
        name: `${domain}${ext}`,
        available: data.Status !== 0
      });
    } catch (error) {
      results.push({
        name: `${domain}${ext}`,
        available: true
      });
    }
  }

  return results;
}

async function checkSocialMediaAvailability(username: string) {
  const results = [];

  for (const platform of SOCIAL_PLATFORMS) {
    try {
      const response = await fetch(platform.url + username, {
        method: 'HEAD',
        redirect: 'follow'
      });
      results.push({
        name: platform.name,
        available: response.status === 404
      });
    } catch (error) {
      results.push({
        name: platform.name,
        available: true
      });
    }
  }

  return results;
}

async function checkBusinessNameAvailability(name: string) {
  // Simulated business name check
  // In production, you'd integrate with actual business registries
  const countries = [
    { country: 'United States (USPTO)', available: Math.random() > 0.5 },
    { country: 'United Kingdom (Companies House)', available: Math.random() > 0.5 },
    { country: 'Canada (NUANS)', available: Math.random() > 0.5 }
  ];

  return countries;
}

export async function POST(request: NextRequest) {
  try {
    const { term } = await request.json();

    if (!term || term.trim().length === 0) {
      return NextResponse.json(
        { error: 'Search term is required' },
        { status: 400 }
      );
    }

    const cleanTerm = term.toLowerCase().replace(/[^a-z0-9]/g, '');

    const [domains, social, business] = await Promise.all([
      checkDomainAvailability(cleanTerm),
      checkSocialMediaAvailability(cleanTerm),
      checkBusinessNameAvailability(cleanTerm)
    ]);

    return NextResponse.json({
      term: cleanTerm,
      domains,
      social,
      business,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

