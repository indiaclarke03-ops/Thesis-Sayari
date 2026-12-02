/**
 * Publication switches. PUBLISH_SAYARI_DETAIL stays false until the author has checked
 * Sayari's terms. While false, the public build hides Sayari entity IDs, record IDs and
 * source-document names, showing a generic citation instead
 * (e.g. "Sayari, corporate registry, MEX, 2021").
 */
export const PUBLISH_SAYARI_DETAIL = false;

export const THESIS_SITE_URL = 'https://indiaclarke03-ops.github.io/UPFThesis/';
export const SITE_URL = 'https://indiaclarke03-ops.github.io/Thesis-Sayari/';

/** Site title: one place to change it (pipeline/build_public_data.py reads these two lines too). */
export const SITE_TITLE = 'Both Hands';
export const SITE_SUBTITLE = 'How public money, public owners and public courts meet the ultra-processed food industry';
