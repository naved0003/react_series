const counters = { pageViews: 0, contactSubmissions: 0 };

export function track(req, res) {
  const { event } = req.body;
  if (event && Object.hasOwn(counters, event)) counters[event] += 1;
  res.json({ ok: true });
}

export function getAnalytics(_req, res) {
  res.json(counters);
}
