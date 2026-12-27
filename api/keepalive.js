// Hit daily by the Vercel cron in vercel.json. A tiny read counts as activity,
// which stops Supabase's free tier from pausing the doodle database after a
// week of no visitors. Same public key as doodle-config.js.
module.exports = async function (req, res) {
  try {
    var r = await fetch("https://izhvcrkpuuzkuiiohjdr.supabase.co/rest/v1/doodles?select=id&limit=1", {
      headers: { apikey: "sb_publishable_nBEUCzhbfungyJg43_meRw_iu-FfMCx" }
    });
    res.status(r.ok ? 200 : 502).send(r.ok ? "awake" : "supabase answered " + r.status);
  } catch (e) {
    res.status(502).send("supabase unreachable (paused?): " + e.message);
  }
};
