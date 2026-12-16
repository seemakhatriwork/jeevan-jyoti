const fields = ['utm_source', 'utm_medium', 'utm_campaign'];
const storageKey = 'jj-campaign-source';

export function campaignSource(query: { get(key: string): string | null }): string {
  return fields.map(key => query.get(key)?.trim()).filter(Boolean).join(' / ').slice(0, 120);
}

export function rememberCampaign(document: Document, source: string): string {
  try {
    const storage = document.defaultView?.sessionStorage;
    if (source) storage?.setItem(storageKey, source);
    return source || storage?.getItem(storageKey) || '';
  } catch {
    return source;
  }
}

export function searchReferral(referrer: string): string {
  try {
    const host = new URL(referrer).hostname;
    // A referring domain alone cannot distinguish paid clicks from organic traffic.
    if (/^(www[.])?google[.](com|co[.]in)$/.test(host)) return 'Google / referral';
    if (host === 'chatgpt.com' || host === 'chat.openai.com') return 'ChatGPT / referral';
    if (host === 'gemini.google.com') return 'Gemini / referral';
    if (host === 'copilot.microsoft.com') return 'Copilot / referral';
    if (host === 'perplexity.ai' || host === 'www.perplexity.ai') return 'Perplexity / referral';
  } catch {
    // Referrer can be empty on a direct visit.
  }
  return '';
}
