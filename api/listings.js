// api/listings.js: the admin's Get Listed screen (see lib/listings.js).
// Anyone logged in to the admin can use it, editors too.
//
// GET                                             everything the screen shows
// POST { action: "listings-update", id, patch }   status, listing link, login, notes
// POST { action: "listings-kit", kit }            the details every listing uses
// POST { action: "listings-dr", value, date }     Domain Rating, typed in by hand
// POST { action: "listings-add", site }           a site that isn't on the list yet
// POST { action: "listings-check", ids }          open listings and look for our link
//                                                 (no ids: the 8 checked longest ago)

const { requireAuth } = require('../lib/requireAuth');
const listings = require('../lib/listings');

module.exports = requireAuth(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') return res.status(200).json(await listings.view());
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    let body = req.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body || '{}'); } catch (e) { body = {}; } }
    if (body.action === 'listings-update') return res.status(200).json(await listings.updateSite(body, req.user));
    if (body.action === 'listings-kit') return res.status(200).json(await listings.saveKit(body, req.user));
    if (body.action === 'listings-dr') return res.status(200).json(await listings.saveDr(body, req.user));
    if (body.action === 'listings-add') return res.status(200).json(await listings.addSite(body, req.user));
    if (body.action === 'listings-check') {
      const ids = (Array.isArray(body.ids) ? body.ids : []).map(String).slice(0, 8);
      return res.status(200).json(ids.length ? await listings.checkSites(ids, req.user.name || req.user.username) : await listings.checkDue(8));
    }
    return res.status(400).json({ error: 'Unknown action.' });
  } catch (e) {
    res.status(e.status && e.status < 600 ? e.status : 500).json({ error: e.expose ? e.message : `Something went wrong: ${e.message}` });
  }
});
