// Builds the body for POST /crm/v3/objects/notes (a copied note, linked to one deal).
// Replaces Make's "Create a note" module, which saved every copy's Activity Date (hs_timestamp)
// as midnight UTC: the time of day was dropped, so copies sorted before the deal's creation.
// Inputs: body (note HTML), timestamp (source note's hs_timestamp), fallback (optional, e.g. the
// source note's hs_createdate), dealId (deal in the destination portal).
function iso(v) {
    const s = clean(v);
    if (!s) return "";
    const d = /^\d+$/.test(s) ? new Date(Number(s)) : new Date(s);
    return isNaN(d.getTime()) ? "" : d.toISOString();
}
const dealId = clean(input.dealId);
if (!dealId) throw new Error("Missing dealId - cannot create the note.");
const timestamp = iso(input.timestamp) || iso(input.fallback) || new Date().toISOString();
const body = (input.body === null || input.body === undefined) ? "" : String(input.body);
return {
    body: JSON.stringify({
        properties: { hs_note_body: body, hs_timestamp: timestamp },
        associations: [{ to: { id: dealId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 214 }] }]
    }),
    timestamp
};
