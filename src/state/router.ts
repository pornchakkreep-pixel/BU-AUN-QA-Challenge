export type AppRoute =
  | {name: 'home'; path: '/'}
  | {name: 'event'; path: string; eventId: string}
  | {name: 'avatar'; path: '/avatar'}
  | {name: 'play'; path: '/play'}
  | {name: 'ranking'; path: '/ranking'}
  | {name: 'register'; path: '/register'}
  | {name: 'pass'; path: '/pass'}
  | {name: 'quiz-recovery'; path: string; sessionId: string; kind: 'quiz' | 'result'}
  | {name: 'not-found'; path: string};

export function normalizeRoutePath(rawRoute: string): string {
  const stripped = rawRoute.replace(/^#/, '').trim();
  if (!stripped || stripped === '/' || stripped === '/index.html') {
    return '/';
  }
  const withLeadingSlash = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return withLeadingSlash.length > 1
    ? withLeadingSlash.replace(/\/+$/, '')
    : withLeadingSlash;
}

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export function parseHashRoute(rawHash: string): AppRoute {
  const path = normalizeRoutePath(rawHash);

  if (path === '/') {
    return {name: 'home', path: '/'};
  }
  if (path === '/avatar') {
    return {name: 'avatar', path: '/avatar'};
  }
  if (path === '/play') {
    return {name: 'play', path: '/play'};
  }
  if (path === '/ranking') {
    return {name: 'ranking', path: '/ranking'};
  }
  if (path === '/register') {
    return {name: 'register', path: '/register'};
  }
  if (path === '/pass') {
    return {name: 'pass', path: '/pass'};
  }

  const eventMatch = /^\/event\/([^/]+)$/.exec(path);
  if (eventMatch && eventMatch[1]) {
    return {
      name: 'event',
      path,
      eventId: safeDecodeSegment(eventMatch[1]),
    };
  }

  const quizMatch = /^\/quiz\/([^/]+)$/.exec(path);
  if (quizMatch && quizMatch[1]) {
    return {
      name: 'quiz-recovery',
      path,
      sessionId: safeDecodeSegment(quizMatch[1]),
      kind: 'quiz',
    };
  }

  const resultMatch = /^\/result\/([^/]+)$/.exec(path);
  if (resultMatch && resultMatch[1]) {
    return {
      name: 'quiz-recovery',
      path,
      sessionId: safeDecodeSegment(resultMatch[1]),
      kind: 'result',
    };
  }

  return {name: 'not-found', path};
}

/**
 * Supports both hash routing (#/ranking) and direct SPA pathname visits (/ranking)
 * served via Netlify rewrite rules without introducing a duplicate router.
 */
export function parseAppRoute(rawHash: string, pathname = '/'): AppRoute {
  const trimmedHash = rawHash.trim();
  if (trimmedHash && trimmedHash !== '#') {
    return parseHashRoute(trimmedHash);
  }
  const normalizedPathname = normalizeRoutePath(pathname);
  if (normalizedPathname !== '/') {
    return parseHashRoute(normalizedPathname);
  }
  return {name: 'home', path: '/'};
}

export function toHashHref(path: string): string {
  const normalized = normalizeRoutePath(path);
  return `#${normalized}`;
}
