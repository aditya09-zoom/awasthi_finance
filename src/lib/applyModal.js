export function openApplyModalFromHref(href = '') {
  if (typeof window === 'undefined') return;
  let loanType = '';
  let loanAmount = '';
  try {
    const url = new URL(href, window.location.origin);
    loanType = url.searchParams.get('loan') || '';
    loanAmount = url.searchParams.get('amount') || '';
  } catch {
    // ignore malformed href
  }
  window.dispatchEvent(
    new CustomEvent('awasthi:open-apply-modal', {
      detail: { loanType, loanAmount },
    })
  );
}

export function openApplyModal(detail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('awasthi:open-apply-modal', { detail }));
}
