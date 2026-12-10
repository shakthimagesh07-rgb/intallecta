async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed (${response.status})`);
  }
  return payload;
}

export function sendMessage(messages, preferences) {
  return request('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ messages, preferences }),
  });
}

export function getBriefing() {
  return request('/api/briefing');
}

export function getGoldRates() {
  return request('/api/gold-rates');
}
