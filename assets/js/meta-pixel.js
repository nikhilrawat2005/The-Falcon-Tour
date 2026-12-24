/* ==========================================================================
   The Falcon Tour — Meta Pixel Event Tracking Utility
   Pixel ID: 1224836386533112
   ========================================================================== */
(function (window, document) {
  'use strict';

  var META_PIXEL_ID = '1224836386533112';
  window.META_PIXEL_ID = META_PIXEL_ID;

  function cleanParams(params) {
    if (!params || typeof params !== 'object') return undefined;
    var out = {};
    var hasKeys = false;
    Object.keys(params).forEach(function (key) {
      var val = params[key];
      if (val !== undefined && val !== null && val !== '') {
        out[key] = val;
        hasKeys = true;
      }
    });
    return hasKeys ? out : undefined;
  }

  /**
   * Safely fires a standard or custom Meta Pixel event.
   * @param {string} eventName
   * @param {Record<string, unknown>} [params]
   */
  function trackMetaEvent(eventName, params) {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
      return;
    }
    try {
      var cleaned = cleanParams(params);
      if (cleaned) {
        window.fbq('track', eventName, cleaned);
      } else {
        window.fbq('track', eventName);
      }
    } catch (_err) {
      // Never break user interactions if ad-blockers or network rules interfere
    }
  }

  function trackViewContent(params) {
    var p = params || {};
    trackMetaEvent('ViewContent', {
      content_name: p.content_name,
      content_category: p.content_category,
      content_ids: p.content_ids,
      value: p.value,
      currency: p.value !== undefined ? p.currency || 'INR' : p.currency,
    });
  }

  function trackLead(params) {
    var p = params || {};
    trackMetaEvent('Lead', {
      content_name: p.content_name,
      content_category: p.content_category,
      value: p.value,
      currency: p.value !== undefined ? p.currency || 'INR' : p.currency,
    });
  }

  function trackContact(params) {
    var p = params || {};
    trackMetaEvent('Contact', {
      content_name: p.content_name,
    });
  }

  function trackInitiateCheckout(params) {
    var p = params || {};
    trackMetaEvent('InitiateCheckout', {
      content_name: p.content_name,
      content_category: p.content_category,
      value: p.value,
      currency: p.value !== undefined ? p.currency || 'INR' : p.currency,
    });
  }

  function trackSearch(params) {
    var p = params || {};
    trackMetaEvent('Search', {
      search_string: p.search_string,
    });
  }

  function trackCompleteRegistration(params) {
    var p = params || {};
    trackMetaEvent('CompleteRegistration', {
      content_name: p.content_name,
    });
  }

  window.trackMetaEvent = trackMetaEvent;
  window.trackViewContent = trackViewContent;
  window.trackLead = trackLead;
  window.trackContact = trackContact;
  window.trackInitiateCheckout = trackInitiateCheckout;
  window.trackSearch = trackSearch;
  window.trackCompleteRegistration = trackCompleteRegistration;

  function parseNumericPrice(raw) {
    if (typeof raw === 'number' && isFinite(raw) && raw > 0) return raw;
    if (typeof raw !== 'string') return undefined;
    var digits = raw.replace(/[^0-9.]/g, '');
    if (!digits) return undefined;
    var parsed = parseFloat(digits);
    return isFinite(parsed) && parsed > 0 ? parsed : undefined;
  }

  function inferPackageRegion(title) {
    var lower = (title || '').toLowerCase();
    var regions = [
      ['europe', 'Europe'],
      ['swiss', 'Europe'],
      ['paris', 'Europe'],
      ['uk', 'Europe'],
      ['scotland', 'Europe'],
      ['scandinavia', 'Scandinavia'],
      ['iceland', 'Iceland'],
      ['japan', 'Japan'],
      ['dubai', 'Dubai'],
      ['vietnam', 'Vietnam'],
      ['bali', 'Bali'],
      ['singapore', 'Singapore'],
      ['thailand', 'Thailand'],
      ['australia', 'Australia'],
      ['new zealand', 'New Zealand'],
      ['usa', 'USA'],
      ['america', 'USA'],
      ['sri lanka', 'Sri Lanka'],
      ['bhutan', 'Bhutan'],
      ['almaty', 'Almaty'],
      ['kashmir', 'Kashmir'],
      ['kerala', 'Kerala'],
      ['ladakh', 'Ladakh'],
    ];
    for (var i = 0; i < regions.length; i++) {
      if (lower.indexOf(regions[i][0]) !== -1) return regions[i][1];
    }
    return 'Tour Package';
  }

  function extractPackageMetadata() {
    var h1 = document.querySelector('h1');
    var rawTitle = (h1 && h1.textContent ? h1.textContent : document.title || '').trim();
    var contentName = rawTitle.split('|')[0].trim() || rawTitle;
    var value;

    var ldScripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < ldScripts.length; i++) {
      try {
        var data = JSON.parse(ldScripts[i].textContent || '');
        if (data && data['@type'] === 'TouristTrip') {
          if (data.name) {
            contentName = String(data.name).split('|')[0].trim();
          }
          if (data.offers && data.offers.price !== undefined) {
            value = parseNumericPrice(String(data.offers.price));
          }
          break;
        }
      } catch (_e) {
        // Ignore malformed JSON-LD
      }
    }

    if (value === undefined) {
      var priceEl = document.querySelector('.price-amount, .pkg-price, [data-price]');
      if (priceEl) {
        value = parseNumericPrice(priceEl.getAttribute('data-price') || priceEl.textContent || '');
      }
    }

    return {
      content_name: contentName,
      content_category: inferPackageRegion(rawTitle || window.location.pathname),
      value: value,
      currency: 'INR',
    };
  }

  var viewContentFired = false;
  function firePageViewContent() {
    if (viewContentFired) return;
    var pathname = (window.location && window.location.pathname) || '';

    if (/\/packages\/(?:package|trip)-[^/]+\.html$/i.test(pathname)) {
      viewContentFired = true;
      trackViewContent(extractPackageMetadata());
      return;
    }

    var h1 = document.querySelector('h1');
    var heading = (h1 && h1.textContent ? h1.textContent : document.title || '').trim();

    if (/\/destinations\/destination-[^/]+\.html$/i.test(pathname)) {
      viewContentFired = true;
      trackViewContent({ content_name: heading, content_category: 'Destination' });
    } else if (/\/activities\/activity-[^/]+\.html$/i.test(pathname)) {
      viewContentFired = true;
      trackViewContent({ content_name: heading, content_category: 'Activity' });
    } else if (/\/blogs\/[^/]+\/[^/]+\.html$/i.test(pathname)) {
      viewContentFired = true;
      trackViewContent({ content_name: heading, content_category: 'Blog' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', firePageViewContent);
  } else {
    firePageViewContent();
  }

  // Global click delegation for Contact, InitiateCheckout, and Search filter pills
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    // 1. Filter pill clicks (Search event on packages/index.html & blogs/index.html)
    var pill = target.closest('.filter-pill');
    if (pill) {
      var filterVal =
        pill.getAttribute('data-filter-country') ||
        pill.getAttribute('data-filter-region') ||
        (pill.textContent || '').trim();
      if (filterVal && filterVal.toLowerCase() !== 'all') {
        trackSearch({ search_string: (pill.textContent || filterVal).trim() });
      }
      return;
    }

    // 2. Plan My Trip CTA -> InitiateCheckout
    var planCta = target.closest('[onclick*="openInquiryModal"]');
    if (planCta) {
      trackInitiateCheckout({
        content_name: 'Plan My Trip CTA',
        content_category: 'Trip Inquiry',
      });
    }

    // 3. Anchor CTAs (WhatsApp, Phone, Email, Package Inquiry)
    var anchor = target.closest('a[href]');
    if (!anchor) return;

    var href = (anchor.getAttribute('href') || '').trim();
    var lower = href.toLowerCase();
    var pathname = (window.location && window.location.pathname) || '';
    var isPackagePage = /\/packages\/(?:package|trip)-[^/]+\.html$/i.test(pathname);

    if (
      isPackagePage &&
      (anchor.classList.contains('btn-primary') ||
        /book now|inquire|request custom quote/i.test(anchor.textContent || ''))
    ) {
      trackInitiateCheckout(extractPackageMetadata());
    }

    if (lower.indexOf('wa.me') !== -1 || lower.indexOf('api.whatsapp.com') !== -1) {
      trackContact({ content_name: 'WhatsApp' });
    } else if (lower.indexOf('tel:') === 0) {
      trackContact({ content_name: 'Phone Call' });
    } else if (lower.indexOf('mailto:') === 0) {
      trackContact({ content_name: 'Email' });
    }
  });
})(window, document);
