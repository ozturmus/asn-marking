import React, { useState } from "react";

const summarySeed = [
  { asn: "ASN100245", articles: 12, skus: 8, cases: 96 },
  { asn: "ASN100246", articles: 6, skus: 5, cases: 42 },
];

const detailsSeed = {
  ASN100245: [
    { po: "4500123410", article: "A-10001", size: "M", units: 120, cases: 12, cross: "" },
    { po: "4500123411", article: "A-10002", size: "L", units: 96, cases: 8, cross: "" },
  ],
  ASN100246: [
    { po: "4500123413", article: "B-20001", size: "S", units: 72, cases: 6, cross: "" },
  ]
};

export default function App() {
  const [input, setInput] = useState("");
  const [asnList, setAsnList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [updated, setUpdated] = useState([]);

  const submit = () => {
    const parsed = input.split(",").map(i => i.trim()).filter(Boolean);
    setAsnList(parsed);
    setSelected(null);
  };

  const update = () => {
    if (!updated.includes(selected)) {
      setUpdated([...updated, selected]);
    }
    setSelected(null);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Inbound Receiving</h2>

      {!selected ? (
        <>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              style={{ flex: 1, height: 30 }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ASN1, ASN2"
            />
            <button onClick={submit}>Submit</button>
          </div>

          <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>ASN</th>
                <th>Articles</th>
                <th>SKU</th>
                <th>Cases</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {asnList.map(asn => {
                const found = summarySeed.find(s => s.asn === asn) || {};
                return (
                  <tr key={asn} style={{ borderTop: "1px solid #ccc", cursor: "pointer" }}
                      onClick={() => setSelected(asn)}>
                    <td>{asn}</td>
                    <td>{found.articles}</td>
                    <td>{found.skus}</td>
                    <td>{found.cases}</td>
                    <td>{updated.includes(asn) ? "✅ Updated" : ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      ) : (
        <>
          <div style={{ marginBottom: 10 }}>
            <button onClick={() => setSelected(null)}>Back</button>
            <span style={{ marginLeft: 10 }}>ASN: {selected}</span>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>PO</th>
                <th>Article</th>
                <th>Size</th>
                <th>Units</th>
                <th>Cases</th>
                <th>Cross Dock Qty</th>
              </tr>
            </thead>
            <tbody>
              {detailsSeed[selected]?.map((row, i) => (
                <tr key={i} style={{ borderTop: "1px solid #ccc" }}>
                  <td>{row.po}</td>
                  <td>{row.article}</td>
                  <td>{row.size}</td>
                  <td>{row.units}</td>
                  <td>{row.cases}</td>
                  <td>
                    <input style={{ height: 25 }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 10 }}>
            <button onClick={update}>Update</button>
          </div>
        </>
      )}
    </div>
  );
}
