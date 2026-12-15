
import { useRef, useState } from "react";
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
    const csv =
      "Brand,OEM / MPN,Məhsul adı,Miqdar\nGree,15013060,Fan motoru,3\nDaikin,5014625,İdarəetmə kartı,2";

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
          Siyahı yoxlanıldı
        </strong>
        <span>{rows.length} məhsul</span>
      </div>

      {rows.length === 0 ? (
        <p className="bq-empty">Siyahıda məhsul yoxdur.</p>
      ) : (
        <div className="bq-preview-list">
          {rows.map((row) => (
            <div className="bq-preview-row" key={row.id}>
              <div>
                <strong>{row.brand || "Marka göstərilməyib"}</strong>
                <span>{row.mpn || "MPN qeyd edilməyib"}</span>
              </div>

              <p>{row.name || "Məhsul adı göstərilməyib"}</p>

              <span className="bq-quantity">
                {row.quantity} ədəd
              </span>

              <button
                type="button"
                aria-label="Sətiri sil"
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
          alert("Siyahı hazırdır. Backend inteqrasiyası növbəti mərhələdə qoşulacaq.");
        }}
      >
        Sorğunu göndər
        <ArrowRight size={18} />
      </button>
    </div>
  );

  return (
    <section className="bulk-quote-section" id="bulk-quote">
      <div className="bq-container">
        <div className="bq-intro">
          <h2>
            Toplu qiymət
            <br />
            sorğusu
          </h2>

          <p>
            Hissələrin siyahısını göndərin. SpareHVAC sizin üçün
            vahid qiymət təklifi hazırlasın.
          </p>

          <div className="bq-steps">
            <div className="bq-step">
              <span>1</span>
              <strong>Siyahını əlavə edin</strong>
            </div>

            <div className="bq-step">
              <span>2</span>
              <strong>Hissələri yoxlayın</strong>
            </div>

            <div className="bq-step">
              <span>3</span>
              <strong>Sorğunu göndərin</strong>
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
              Fayl yüklə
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
              Siyahını yapışdır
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
              Əl ilə əlavə et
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
                  {file ? file.name : "Faylı buraya sürükləyin"}
                </h3>

                <p>
                  {file
                    ? `${(file.size / 1024).toFixed(1)} KB`
                    : "Excel, CSV, PDF və şəkil formatları"}
                </p>

                <button
                  type="button"
                  className="bq-choose-file"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Fayl seç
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
                Excel şablonunu yüklə
              </button>

              {file &&
                !["csv", "txt"].includes(
                  file.name.split(".").pop().toLowerCase()
                ) && (
                  <p className="bq-file-note">
                    Fayl seçildi. XLSX və PDF fayllarının avtomatik
                    oxunması üçün parser/backend inteqrasiyası tələb olunur.
                  </p>
                )}

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                disabled={!rows.length}
                onClick={() => setChecked(true)}
              >
                Siyahını yoxla
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {activeTab === "paste" && (
            <div className="bq-tab-content">
              <p className="bq-instruction">
                Siyahını Excel-dən və ya e-poçtdan köçürüb
                buraya yapışdırın.
              </p>

              <textarea
                className="bq-paste-area"
                value={pasteText}
                onChange={(event) => {
                  setPasteText(event.target.value);
                  setChecked(false);
                }}
                placeholder={`Gree\t15013060\tFan motoru\t3
Daikin\t5014625\tİdarəetmə kartı\t2
Danfoss\tKP15\tTəzyiq relesi\t5`}
              />

              <div className="bq-textarea-footer">
                <span>
                  {pasteText.split(/\r?\n/).filter(Boolean).length} sətir
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setPasteText("");
                    setRows([]);
                    setChecked(false);
                  }}
                >
                  Təmizlə
                </button>
              </div>

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                onClick={handlePasteCheck}
                disabled={!pasteText.trim()}
              >
                Siyahını yoxla
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {activeTab === "manual" && (
            <div className="bq-tab-content">
              <div className="bq-manual-table">
                <div className="bq-table-head">
                  <span>Brand</span>
                  <span>OEM / MPN</span>
                  <span>Məhsul adı</span>
                  <span>Miqdar</span>
                  <span />
                </div>

                {manualRows.map((row, index) => (
                  <div className="bq-table-row" key={index}>
                    <input
                      value={row.brand}
                      placeholder="Marka"
                      onChange={(event) =>
                        updateManualRow(index, "brand", event.target.value)
                      }
                    />

                    <input
                      value={row.mpn}
                      placeholder="OEM kodu"
                      onChange={(event) =>
                        updateManualRow(index, "mpn", event.target.value)
                      }
                    />

                    <input
                      value={row.name}
                      placeholder="Məhsul adı"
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
                      aria-label="Sətiri sil"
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
                Yeni sətir əlavə et
              </button>

              <p className="bq-instruction">
                Hissə kodunu bilmirsinizsə, məhsulun adını yazın.
              </p>

              {checked && renderRows()}

              <button
                type="button"
                className="bq-submit"
                onClick={handleManualCheck}
              >
                Siyahını yoxla
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
