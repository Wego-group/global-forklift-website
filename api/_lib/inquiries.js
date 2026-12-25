const columns = [
  "id", "site", "submitted_at", "name", "phone", "email", "company", "country",
  "product", "quantity", "message", "source_path", "language", "inquiry_type", "preferred_contact"
];

// Keep notifications working during rollout and on storage outages.
export async function archiveInquiry(lead) {
  const { CF_ACCOUNT_ID: account, CF_D1_DATABASE_ID: db, CF_D1_TOKEN: token } = process.env;
  if (!account && !db && !token) return false;
  try {
    if (!account || !db || !token) throw new Error();
    const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${db}/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        sql: `INSERT INTO inquiries (${columns.join(",")}) VALUES (${columns.map(() => "?").join(",")})`,
        params: columns.map(key => lead[key] || "")
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success || !data.result?.[0]?.success) throw new Error();
    return true;
  } catch {
    console.error("Inquiry archive failed", lead.id);
    return false;
  }
}
