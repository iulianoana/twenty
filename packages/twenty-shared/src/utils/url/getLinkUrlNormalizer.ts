import { type FieldLinksVariant } from '@/types/FieldMetadataSettings';
import { normalizeDomain } from '@/utils/url/normalizeDomain';
import { normalizeUrlOrigin } from '@/utils/url/normalizeUrlOrigin';

const SCHEME_PREFIX_REGEX = /^[a-z][a-z0-9+.-]*:\/\//i;

// A link typed without a scheme ("acme.com") is a domain: store it the way domains are stored
export const getLinkUrlNormalizer = (
  linksVariant: FieldLinksVariant | undefined,
): ((url: string) => string) =>
  linksVariant === 'domain'
    ? normalizeDomain
    : (url: string) =>
        SCHEME_PREFIX_REGEX.test(url.trim())
          ? normalizeUrlOrigin(url)
          : normalizeDomain(url);
