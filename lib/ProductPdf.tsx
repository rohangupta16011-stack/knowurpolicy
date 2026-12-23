import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { DigitalProduct, ProductBlock } from "@/lib/products";

// Renders a digital product (lib/products.ts) to PDF. Built-in Helvetica only
// covers WinAnsi, so symbols it can't draw (₹, ☐, →) are swapped for plain
// text before rendering.

const NAVY = "#0A2540";
const NAVY_MID = "#15406B";
const AMBER = "#C96A00";
const CREAM = "#FAF8F5";
const INK_12 = "#E2DCD3";
const AMBER_SOFT = "#FFF4E5";

const pdfText = (s: string) =>
  s
    .replace(/₹\s?/g, "Rs ")
    .replace(/☐/g, "[ ]")
    .replace(/→/g, "->")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

const s = StyleSheet.create({
  page: {
    paddingTop: 44,
    paddingBottom: 60,
    paddingHorizontal: 44,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: NAVY,
    backgroundColor: CREAM,
    lineHeight: 1.45,
  },
  brand: { fontSize: 11, fontFamily: "Helvetica-Bold", marginBottom: 14 },
  amber: { color: AMBER },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", lineHeight: 1.2, marginBottom: 8 },
  tagline: { fontSize: 11, color: NAVY_MID, marginBottom: 6 },
  meta: { fontSize: 8.5, color: NAVY_MID, marginBottom: 18 },
  h2: {
    fontSize: 13.5,
    fontFamily: "Helvetica-Bold",
    marginTop: 16,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: INK_12,
  },
  p: { marginBottom: 7 },
  li: { flexDirection: "row", marginBottom: 4 },
  bullet: { width: 14, color: AMBER, fontFamily: "Helvetica-Bold" },
  liText: { flex: 1 },
  note: {
    backgroundColor: AMBER_SOFT,
    borderLeftWidth: 3,
    borderLeftColor: AMBER,
    padding: 8,
    marginVertical: 6,
    fontSize: 9,
    color: NAVY_MID,
  },
  tplBox: {
    borderWidth: 1,
    borderColor: INK_12,
    backgroundColor: "#FFFFFF",
    padding: 10,
    marginBottom: 10,
  },
  tplTitle: { fontFamily: "Helvetica-Bold", marginBottom: 6 },
  tplBody: { fontFamily: "Courier", fontSize: 8.8, lineHeight: 1.4 },
  table: { borderWidth: 1, borderColor: INK_12, marginVertical: 6 },
  tr: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: INK_12 },
  th: {
    flex: 1,
    padding: 5,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
    backgroundColor: "#F1ECE4",
  },
  td: { flex: 1, padding: 5, fontSize: 8.5, minHeight: 20 },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 44,
    right: 44,
    fontSize: 7.5,
    color: NAVY_MID,
    textAlign: "center",
  },
  src: { fontSize: 8.5, color: NAVY_MID, marginBottom: 3 },
});

function Block({ b }: { b: ProductBlock }) {
  switch (b.kind) {
    case "p":
      return <Text style={s.p}>{pdfText(b.text)}</Text>;
    case "note":
      return <Text style={s.note}>{pdfText(b.text)}</Text>;
    case "list":
    case "steps":
      return (
        <View style={{ marginBottom: 6 }}>
          {b.items.map((item, i) => (
            <View key={i} style={s.li} wrap={false}>
              <Text style={s.bullet}>{b.kind === "steps" ? `${i + 1}.` : "•"}</Text>
              <Text style={s.liText}>{pdfText(item)}</Text>
            </View>
          ))}
        </View>
      );
    case "template":
      return (
        <View style={s.tplBox} wrap={false}>
          <Text style={s.tplTitle}>{pdfText(b.title)}</Text>
          <Text style={s.tplBody}>{pdfText(b.body)}</Text>
        </View>
      );
    case "table":
      return (
        <View style={s.table}>
          <View style={s.tr} fixed>
            {b.head.map((h, i) => (
              <Text key={i} style={s.th}>
                {pdfText(h)}
              </Text>
            ))}
          </View>
          {b.rows.map((row, r) => (
            <View key={r} style={s.tr} wrap={false}>
              {row.map((cell, c) => (
                <Text key={c} style={s.td}>
                  {pdfText(cell)}
                </Text>
              ))}
            </View>
          ))}
        </View>
      );
  }
}

export function ProductPdf({
  product,
  buyerEmail,
}: {
  product: DigitalProduct;
  buyerEmail: string;
}) {
  return (
    <Document title={product.name} author="KnowUrPolicy">
      <Page size="A4" style={s.page}>
        {/* Static on purpose: render-prop page numbers come out blank with
            this @react-pdf version. */}
        <Text style={s.footer} fixed>
          {pdfText(product.name)} · Licensed to {buyerEmail} · knowurpolicy.info
        </Text>
        <Text style={s.brand}>
          Know<Text style={s.amber}>Ur</Text>Policy
        </Text>
        <Text style={s.title}>{pdfText(product.name)}</Text>
        <Text style={s.tagline}>{pdfText(product.tagline)}</Text>
        <Text style={s.meta}>
          Licensed to {buyerEmail} for personal use. Rules checked against IRDAI
          sources as of December 2026. knowurpolicy.info
        </Text>

        {product.sections.map((sec) => (
          <View key={sec.heading}>
            {/* Keep each heading on the same page as its first block. */}
            <View wrap={false}>
              <Text style={s.h2}>{pdfText(sec.heading)}</Text>
              {sec.blocks[0] && <Block b={sec.blocks[0]} />}
            </View>
            {sec.blocks.slice(1).map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </View>
        ))}

        <Text style={s.h2} minPresenceAhead={80}>
          Sources
        </Text>
        {product.sources.map((src) => (
          <Text key={src.url} style={s.src}>
            {pdfText(src.label)}: {src.url}
          </Text>
        ))}
        <Text style={s.note}>
          KnowUrPolicy explains documents in plain English. This is general
          information, not legal, insurance or financial advice. For decisions
          with legal or financial consequences, consult a qualified
          professional or your insurer.
        </Text>

      </Page>
    </Document>
  );
}
