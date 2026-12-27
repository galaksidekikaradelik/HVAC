import { useTranslation } from "react-i18next";
import "../style/pages/brands.css";

const BRANDS = [
  ["ABB", "abb.webp"],
  ["Aermec", "aermec.webp"],
  ["Ariston", "ariston.webp"],
  ["AUX", "aux2.webp"],
  ["Baxi", "baxi.webp"],
  ["Bitzer", "bitzer.webp"],
  ["Bosch", "bosch.webp"],
  ["Carel", "carel.webp"],
  ["Carlo Gavazzi", "carlo-gavazzi.webp"],
  ["Carrier", "carrier.webp"],
  ["Chint", "chint.webp"],
  ["Climaveneta", "climaveneta.webp"],
  ["Control Techniques", "control-techniques.webp"],
  ["Copeland", "copeland.webp"],
  ["Daikin", "daikin.webp"],
  ["Danfoss", "danfoss.webp"],
  ["Delta Electronics", "delta-electronics.webp"],
  ["Dixell", "dixell.webp"],
  ["Ducati Energia", "ducati-energia.webp"],
  ["Eaton", "eaton.webp"],
  ["Eliwell", "eliwell.webp"],
  ["Emerson Climate Technologies", "emerson-climate-technologies.webp"],
  ["Emicon", "emicon.webp"],
  ["EPCOS", "epcos.webp"],
  ["Ferroli", "ferroli.webp"],
  ["Finder", "finder.webp"],
  ["Fuji Electric", "fuji-electric.webp"],
  ["Fujitsu General", "fujitsu-general.webp"],
  ["General", "general.webp"],
  ["Genteq", "genteq.webp"],
  ["Gree", "gree.webp"],
  ["Hager", "hager.webp"],
  ["Haier", "haier.webp"],
  ["Hisense", "hisense.webp"],
  ["Hitachi", "hitachi.webp"],
  ["Honeywell", "honeywell.webp"],
  ["Infineon", "infineon.webp"],
  ["Invertek Drives", "invertek-drives.webp"],
  ["INVT", "invt.webp"],
  ["Johnson Controls", "johnson-controls.webp"],
  ["Kemet", "kemet.webp"],
  ["Kriwan", "kriwan.webp"],
  ["Legrand", "legrand.webp"],
  ["Lennox", "lennox.webp"],
  ["LG", "lg.webp"],
  ["Littelfuse", "littelfuse.webp"],
  ["Lovato Electric", "lovato-electric.webp"],
  ["LS Electric", "ls-electric.webp"],
  ["Mean Well", "mean-well.webp"],
  ["Mersen", "mersen.webp"],
  ["Midea", "midea.webp"],
  ["Mitsubishi Electric", "mitsubishi-electric.webp"],
  ["Mitsubishi Heavy Industries", "mitsubishi-heavy-industries.webp"],
  ["Nichicon", "nichicon.webp"],
  ["Nidec Drives", "nidec-drives.webp"],
  ["Omron", "omron.webp"],
  ["onsemi", "onsemi.webp"],
  ["Panasonic", "panasonic.webp"],
  ["Phoenix Contact", "phoenix-contact.webp"],
  ["Rheem", "rheem.webp"],
  ["Samsung", "samsung.webp"],
  ["Sanhua", "sanhua.webp"],
  ["Sanyo", "sanyo.webp"],
  ["Schneider Electric", "schneider-electric.webp"],
  ["Semikron Danfoss", "semikron-danfoss.webp"],
  ["Siemens", "siemens.webp"],
  ["STMicroelectronics", "stmicroelectronics.webp"],
  ["Supco", "supco.webp"],
  ["Systemair", "systemair.webp"],
  ["TDK", "tdk.webp"],
  ["Toshiba", "toshiba.webp"],
  ["Trane", "trane.webp"],
  ["Vacon", "vacon.webp"],
  ["Vaillant", "vaillant.webp"],
  ["Viessmann", "viessmann.webp"],
  ["Vishay", "vishay.webp"],
  ["WEG", "weg.webp"],
  ["Weidmüller", "weidmuller.webp"],
  ["Yaskawa", "yaskawa.webp"],
  ["York", "york.webp"],
];

export default function Brands() {
  const { t } = useTranslation();

  return (
    <main className="brands-page">
      <div className="brands-container">
        <header className="brands-heading">
          

          <div className="brands-heading-content">
            <h1>{t("brands.title")}</h1>
            <p>{t("brands.subtitle")}</p>
          </div>

          <div className="brands-count">
            <span className="brands-count-number">78</span>
            <span className="brands-count-label">
              {t("brands.count")}
            </span>
          </div>
        </header>

        <section className="brands-grid" aria-label={t("brands.title")}>
          {BRANDS.map(([name, logo], index) => (
            <article
              className="brand-card"
              key={logo}
              style={{ "--brand-index": index }}
            >
              <div className="brand-card-inner">
                <img
                  src={`/logos/${logo}`}
                  alt={name}
                  title={name}
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
