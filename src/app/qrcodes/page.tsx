"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { QRCodeCanvas } from "qrcode.react";
import { useRef, useState } from "react";

const FORM1 =
  "https://docs.google.com/forms/d/e/1FAIpQLSce60cPkvgIvqPDVuQ8LlDNLoIjigSlTKvf3M_WXPOdLoYTTA/viewform?usp=header";
const FORM2 =
  "https://docs.google.com/forms/d/e/1FAIpQLSejoD19pu7gxvOmUoM2DZjy39C2P42H_P3AcstFuy-hfZSEfQ/viewform?usp=header";
const CHAT_BASE = "https://carmen-chat.ralfboltshauser.com";

function getChatLink(num: number) {
  const chatId = encodeURIComponent(num.toString());
  if (num % 2 === 0) {
    return {
      url: `${CHAT_BASE}/exercises?chatId=${chatId}`,
      label: "nicht elaborierend",
      color: "#4CAF50",
    };
  } else {
    return {
      url: `${CHAT_BASE}/?chatId=${chatId}`,
      label: "elaborierend",
      color: "#4CAF50",
    };
  }
}

export default function QRCodesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [firstNum, setFirstNum] = useState(1);
  const [lastNum, setLastNum] = useState(100);

  const handleExportPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, {
      scale: 2,
      backgroundColor: "#fff",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    // Fit image to page width, keep aspect ratio
    const ratio = Math.min(
      pageWidth / canvas.width,
      pageHeight / canvas.height
    );
    const imgWidth = canvas.width * ratio;
    const imgHeight = canvas.height * ratio;
    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("qrcodes.pdf");
  };

  // Group numbers into pairs for 2-column layout
  const pairs: [number, number | null][] = [];
  for (let i = firstNum; i <= lastNum; i += 2) {
    pairs.push([i, i + 1 <= lastNum ? i + 1 : null]);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        color: "#000",
        padding: 64,
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontSize: 48,
          fontWeight: "bold",
          marginBottom: 32,
          color: "#000",
        }}
      >
        QR Codes ({firstNum}-{lastNum})
      </h1>
      <div
        style={{
          display: "flex",
          gap: 32,
          alignItems: "center",
          marginBottom: 48,
        }}
      >
        <label style={{ fontWeight: "bold", fontSize: 24, color: "#000" }}>
          Erste Nummer:
          <input
            type="number"
            min={1}
            max={lastNum}
            value={firstNum}
            onChange={(e) =>
              setFirstNum(
                Math.max(1, Math.min(Number(e.target.value), lastNum))
              )
            }
            style={{
              marginLeft: 16,
              width: 100,
              padding: 12,
              borderRadius: 8,
              border: "2px solid #ccc",
              fontSize: 24,
              color: "#000",
              background: "#fff",
            }}
          />
        </label>
        <label style={{ fontWeight: "bold", fontSize: 24, color: "#000" }}>
          Letzte Nummer:
          <input
            type="number"
            min={firstNum}
            max={9999}
            value={lastNum}
            onChange={(e) =>
              setLastNum(Math.max(firstNum, Number(e.target.value)))
            }
            style={{
              marginLeft: 16,
              width: 100,
              padding: 12,
              borderRadius: 8,
              border: "2px solid #ccc",
              fontSize: 24,
              color: "#000",
              background: "#fff",
            }}
          />
        </label>
      </div>
      <button
        onClick={handleExportPDF}
        style={{
          marginBottom: 48,
          padding: "16px 32px",
          background: "#2563eb",
          color: "#fff",
          borderRadius: 12,
          fontWeight: "bold",
          border: "none",
          cursor: "pointer",
          fontSize: 28,
        }}
      >
        Export as PDF
      </button>
      <div ref={ref}>
        {pairs.map(([num1, num2], idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 32,
              marginBottom: 64,
              width: "100%",
            }}
          >
            {[num1, num2].map(
              (num) =>
                num !== null && (
                  <div
                    key={num}
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      borderBottom: "3px solid #e5e7eb",
                      paddingBottom: 32,
                      background: "#fff",
                      color: "#000",
                    }}
                  >
                    <div
                      style={{
                        width: 80,
                        fontSize: 32,
                        fontWeight: "bold",
                        color: "#000",
                      }}
                    >
                      {num}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          border: "10px solid #FFD600",
                          borderRadius: 14,
                          padding: 6,
                          marginBottom: 6,
                          background: "#fff",
                        }}
                      >
                        <QRCodeCanvas value={FORM1} size={110} />
                      </div>
                      <div
                        style={{ fontSize: 16, color: "#000", marginTop: 6 }}
                      >
                        Fragebogen 1
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          border: `10px solid ${getChatLink(num).color}`,
                          borderRadius: 14,
                          padding: 6,
                          marginBottom: 6,
                          background: "#fff",
                        }}
                      >
                        <QRCodeCanvas value={getChatLink(num).url} size={110} />
                      </div>
                      <div
                        style={{ fontSize: 16, color: "#000", marginTop: 6 }}
                      >
                        {getChatLink(num).label}
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          border: "10px solid #2196F3",
                          borderRadius: 14,
                          padding: 6,
                          marginBottom: 6,
                          background: "#fff",
                        }}
                      >
                        <QRCodeCanvas value={FORM2} size={110} />
                      </div>
                      <div
                        style={{ fontSize: 16, color: "#000", marginTop: 6 }}
                      >
                        Fragebogen 2
                      </div>
                    </div>
                  </div>
                )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
