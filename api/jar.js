// Сума банки monobank «За нами дім» для трекера збору. Лише дані банки, без внесків громад.
module.exports = async (req, res) => {
  try {
    const r = await fetch('https://send.monobank.ua/api/handler', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ c: 'hello', clientId: '7jnQhBXhYW', Pc: 'zanamydim', referer: '' })
    });
    const d = await r.json();
    if (typeof d.jarAmount !== 'number') throw new Error('no amount');
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=600');
    res.status(200).json({ amount: d.jarAmount / 100, goal: (d.jarGoal || 2000000000) / 100 });
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'unavailable' });
  }
};
