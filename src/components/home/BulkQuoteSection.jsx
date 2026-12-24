
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  CloudUpload,
  FileSpreadsheet,
  Clipboard,
  Plus,
  Trash2,
  ArrowRight,
  CheckCircle2,
  Download,
} from "lucide-react";

import "../../style/pages/bulk-quote-section.css";

const emptyRow = {
  brand: "",
  mpn: "",
  name: "",
  quantity: 1,
};

export default function BulkQuoteSection() {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("file");
  const [file, setFile] = useState(null);
  const [pasteText, setPasteText] = useState("");
  const [rows, setRows] = useState([]);
  const [manualRows, setManualRows] = useState([{ ...emptyRow }]);
  const [checked, setChecked] = useState(false);

  const fileInputRef = useRef(null);

  const parseText = (text) => {
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) => {
        const values = line.includes("\t")
          ? line.split("\t")
          : line.split(/\s{2,}|,/);

        return {
          id: Date.now() + index,
          brand: values[0]?.trim() || "",
          mpn: values[1]?.trim() || "",
          name: values[2]?.trim() || "",
          quantity: Number(values[3]) || 1,
        };
      });
  };

  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;

    setFile(selectedFile);
    setChecked(false);

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (["csv", "txt"].includes(extension)) {
      const text = await selectedFile.text();
      setRows(parseText(text));
    } else {
      setRows([]);
    }
  };

  const handlePasteCheck = () => {
    const parsed = parseText(pasteText);
    setRows(parsed);
    setChecked(true);
  };

  const handleManualCheck = () => {
    const validRows = manualRows.filter(
      (row) => row.brand || row.mpn || row.name
    );

    setRows(
      validRows.map((row, index) => ({
        ...row,
        id: Date.now() + index,
        quantity: Number(row.quantity) || 1,
      }))
    );

    setChecked(true);
  };

  const updateManualRow = (index, key, value) => {
    setManualRows((previous) =>
      previous.map((row, rowIndex) =>
        rowIndex === index ? { ...row, [key]: value } : row
      )
    );
  };

  const addManualRow = () => {
    setManualRows((previous) => [...previous, { ...emptyRow }]);
  };

  const removeManualRow = (index) => {
    setManualRows((previous) =>
      previous.filter((_, rowIndex) => rowIndex !== index)
    );
  };

  const downloadTemplate = () => {
    const csv = [
      t("bulkQuote.templateHeaders"),
      "Gree,15013060,Fan motor,3",
      "Daikin,5014625,Control board,2",
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sparehvac-rfq-template.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const removeParsedRow = (id) => {
    setRows((previous) => previous.filter((row) => row.id !== id));
  };

  const renderRows = () => (
    <div className="bq-preview">
      <div className="bq-preview-heading">
        <strong>
          <CheckCircle2 size={17} />
          {t("bulkQuote.listChecked")}
        </strong>

        <span>
          {t("bulkQuote.productCount", { count: rows.length })}
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="bq-empty">{t("bulkQuote.emptyList")}</p>
      ) : (
        <div className="bq-preview-list">
          {rows.map((row) => (
            <div className="bq-preview-row" key={row.id}>
              <div>
                <strong>
                  {row.brand || t("bulkQuote.noBrand")}
                </strong>

                <span>
                  {row.mpn || t("bulkQuote.noMpn")}
                </span>
              </div>

              <p>{row.name || t("bulkQuote.noProductName")}</p>

              <span className="bq-quantity">
                {t("bulkQuote.quantityValue", {
                  count: row.quantity,
                })}
              </span>

              <button
                type="button"
                aria-label={t("bulkQuote.removeRow")}
                onClick={() => removeParsedRow(row.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className="bq-submit"
        disabled={!rows.length}
        onClick={() => {
          console.log("Bulk RFQ products:", rows);
          alert(t("bulkQuote.backendNotice"));
        }}
      >
        {t("bulkQuote.submitRequest")}
        <ArrowRight size={18} />
      </button>
    </div>
  );

  return (
    <section className="bulk-quote-section" id="bulk-quote">
      <div className="bq-container">
        <div className="bq-intro">
          <h2>{t("bulkQuote.title")}</h2>

          <p>{t("bulkQuote.subtitle")}</p>

          <div className="bq-steps">
            <div className="bq-step">
              <span>1</span>
              <strong>{t("bulkQuote.step1")}</strong>
            </div>

            <div className="bq-step">
              <span>2</span>
              <strong>{t("bulkQuote.step2")}</strong>
            </div>

            <div className="bq-step">
              <span>3</span>
              <strong>{t("bulkQuote.step3")}</strong>
            </div>
          </div>
        </div>

        <div className="bq-workspace">
          <div className="bq-tabs">
            <button
              type="button"
              className={activeTab === "file" ? "active" : ""}
              onClick={() => {
                setActiveTab("file");
                setChecked(false);
              }}
            >
              <FileSpreadsheet size={17} />
              {t("bulkQuote.uploadFile")}
            </button>

            <button
              type="button"
              className={activeTab === "paste" ? "active" : ""}
              onClick={() => {
                setActiveTab("paste");
                setChecked(false);
              }}
            >
              <Clipboard size={17} />
              {t("bulkQuote.pasteList")}
            </button>

            <button
              type="button"
              className={activeTab === "manual" ? "active" : ""}
              onClick={() => {
                setActiveTab("manual");
                setChecked(false);
              }}
            >
              <Plus size={17} />
              {t("bulkQuote.addManually")}
            </button>
          </div>

          {activeTab === "file" && (
            <div className="bq-tab-content">
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png,.txt"
                onChange={(event) =>
                  handleFile(event.target.files?.[0])
                }
              />

              <div
                className="bq-dropzone"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  handleFile(event.dataTransfer.files?.[0]);
                }}
              >
                <div className="bq-upload-icon">
                  <CloudUpload size={44} strokeWidth={1.7} />
                </div>

                <h3>
                  {file
                    ? file.name
                    : t("bulkQuote.dropFile")}
                </h3>

                <p>
                  {file
                    ? `${(file.size / 1024).toFixed(1)} KB`
                    : t("bulkQuote.supportedFormats")}
                </p>

                <button
                  type="button"
                  className="bq-choose-file"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {t("bulkQuote.chooseFile")}
                </button>

                <span className="bq-file-types">
                  XLSX, XLS, CSV, PDF, JPG, PNG
                </span>
              </div>

              <button
                type="button"
                className="bq-template-link"
                onClick={downloadTemplate}
              >
                <Download size={17} />
                {t("bulkQuote.downloadTemplate")}
              </button>

              {file &&
                !["csv", "txt"].includes(
                  file.name.split(".").pop().toLowerCase()
                ) && (
                  <p className="bq-file-note">
                    {t("bulkQuote.fileParserNote")}
                  </p>
                )}

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                disabled={!rows.length}
                onClick={() => setChecked(true)}
              >
                {t("bulkQuote.checkList")}
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {activeTab === "paste" && (
            <div className="bq-tab-content">
              <p className="bq-instruction">
                {t("bulkQuote.pasteInstruction")}
              </p>

              <textarea
                className="bq-paste-area"
                value={pasteText}
                onChange={(event) => {
                  setPasteText(event.target.value);
                  setChecked(false);
                }}
                placeholder={t("bulkQuote.pastePlaceholder")}
              />

              <div className="bq-textarea-footer">
                <span>
                  {t("bulkQuote.lineCount", {
                    count: pasteText.split(/\r?\n/).filter(Boolean).length,
                  })}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setPasteText("");
                    setRows([]);
                    setChecked(false);
                  }}
                >
                  {t("common.clear")}
                </button>
              </div>

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                onClick={handlePasteCheck}
                disabled={!pasteText.trim()}
              >
                {t("bulkQuote.checkList")}
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {activeTab === "manual" && (
            <div className="bq-tab-content">
              <div className="bq-manual-table">
                <div className="bq-table-head">
                  <span>{t("bulkQuote.brand")}</span>
                  <span>{t("bulkQuote.mpn")}</span>
                  <span>{t("bulkQuote.productName")}</span>
                  <span>{t("bulkQuote.quantity")}</span>
                  <span />
                </div>

                {manualRows.map((row, index) => (
                  <div className="bq-table-row" key={index}>
                    <input
                      value={row.brand}
                      placeholder={t("bulkQuote.brandPlaceholder")}
                      onChange={(event) =>
                        updateManualRow(index, "brand", event.target.value)
                      }
                    />

                    <input
                      value={row.mpn}
                      placeholder={t("bulkQuote.mpnPlaceholder")}
                      onChange={(event) =>
                        updateManualRow(index, "mpn", event.target.value)
                      }
                    />

                    <input
                      value={row.name}
                      placeholder={t("bulkQuote.namePlaceholder")}
                      onChange={(event) =>
                        updateManualRow(index, "name", event.target.value)
                      }
                    />

                    <input
                      type="number"
                      min="1"
                      value={row.quantity}
                      onChange={(event) =>
                        updateManualRow(
                          index,
                          "quantity",
                          event.target.value
                        )
                      }
                    />

                    <button
                      type="button"
                      aria-label={t("bulkQuote.removeRow")}
                      onClick={() => removeManualRow(index)}
                      disabled={manualRows.length === 1}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="bq-add-row"
                onClick={addManualRow}
              >
                <Plus size={17} />
                {t("bulkQuote.addRow")}
              </button>

              <p className="bq-instruction">
                {t("bulkQuote.manualInstruction")}
              </p>

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                onClick={handleManualCheck}
              >
                {t("bulkQuote.checkList")}
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
