const ROWS = [
  { domain: "Military", decay: "Strategic restraint after 26/11. No cross-border action despite 166 killed and clear Pakistani state linkage. Policy: absorb and negotiate.", sovereign: "Surgical Strikes (2016), Balakot airstrikes (2019), Operation Sindoor (2025). Action at source — no external permission required." },
  { domain: "Geopolitics", decay: "Fear of US sanctions shaped nuclear policy. India halted strategic decisions under Western pressure, prioritising approval over national interest.", sovereign: "Purchased Russian oil during Ukraine war despite US pressure — protecting Indian citizens. Strategic autonomy practiced, not merely declared." },
  { domain: "Kashmir", decay: "Article 370 as permanent architecture. Stone-pelting on Indian Army as routine. 43,000+ killed in insurgency from 1989 to 2014.", sovereign: "Abrogation of Article 370 (2019). Full J&K integration. Organised stone-pelting ended. Tourism at record highs post-integration." },
  { domain: "Finances", decay: "₹3.5+ lakh crore in CAG-confirmed scam losses in a single decade. Ministerial imprisonments. Policy paralysis and governance vacuum.", sovereign: "No equivalent CAG mega-scam documented. Record infrastructure spending with third-party audit frameworks introduced." },
  { domain: "Basic Dignity", decay: "550M+ open defecation by 2014. LPG cylinder: urban privilege. No bank accounts for 60% of rural India for 67 years.", sovereign: "100M+ toilets. 90M+ Ujjwala LPG connections. 500M+ Jan Dhan bank accounts. Dignity treated as mandate, not charity." },
  { domain: "Digital", decay: "Finance Minister mocked UPI feasibility in Parliament: questioned whether rural Indians could operate a mobile phone for payments.", sovereign: "India accounts for 46%+ of global real-time digital transactions. UPI replicated by Singapore, UAE, France, and the United Kingdom." },
  { domain: "Global Standing", decay: "Blackmailed by US food aid in 1965. Sanctioned after Pokhran II. Dependent on Western approval for all strategic decisions.", sovereign: "Indian ships cleared through Iranian strait during US–Iran standoff. G20 Presidency. Global South leadership position established." },
  { domain: "Diplomacy", decay: "Kashmir 'internationalised' at UN in 1948 at the point of military victory. Pakistani provocations taken to international forums for mediation.", sovereign: "Indus Waters Treaty suspended post-Pahalgam attack. Bilateral approach enforced. No mediation accepted." },
];

export function ComparisonTable() {
  return (
    <div className="mt-6 overflow-x-auto cmp-wrap">
      <table className="table-fixed w-full min-w-[640px] border-collapse">
        <thead>
          <tr>
            <th className="cmp-th-base cmp-th-domain">Domain</th>
            <th className="cmp-th-base cmp-th-decay">Era of Decay — Pre 2014</th>
            <th className="cmp-th-base cmp-th-sovereign">Era of Sovereignty — Post 2014</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.domain} className="cmp-row">
              <td className="cmp-td-base cmp-td-domain">{r.domain}</td>
              <td className="cmp-td-base cmp-td-decay">{r.decay}</td>
              <td className="cmp-td-base cmp-td-sovereign">{r.sovereign}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
