export default function ConsentPage() {
  const FSsurveyUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSeEPrjLr8pbwFaM0pWdzPxncYz4WOGTq82bhLZBh4Oq20-Ifw/viewform?usp=sharing&ouid=108393674041098126585";
  const SsurveyUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSf2rBuKxukCUVBIVE6dmo5z0A5gIp-_cxfpAEQIfNrdOhtsuw/viewform?usp=sharing&ouid=108393674041098126585";

  return (
    <main
      style={{
        minHeight: "calc(100vh - 60px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        padding: "1.5rem 1rem",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.35)",
          border: "1px solid rgba(255, 255, 255, 0.04)",
          borderRadius: "1.25rem",
          width: "100%",
          maxWidth: "44rem",
          color: "white",
          padding: "1.5rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: "1.5rem",
            background: "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "1.2rem",
            padding: "1.5rem 1.4rem",
            boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
          }}
        >
          {/* Intro / Titel */}
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: 0.7,
              marginBottom: "0.3rem",
            }}
          >
            Bachelorarbeit – Online-Umfrage
          </p>

          <h1
            style={{
              fontSize: "1.6rem",
              fontWeight: 700,
              marginBottom: "1rem",
              lineHeight: 1.3,
            }}
          >
            Umfrage zur Personalplanung in Gleitschirmflugschulen
          </h1>

          {/* Textabsätze */}
          <div
            style={{
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.6,
              fontSize: "0.95rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <p>
              <strong>
                Vielen Dank, dass Sie sich die Zeit nehmen, an meiner Umfrage teilzunehmen
                und damit meine Forschung unterstützen.
              </strong>
            </p>

            <p>
              Mein Name ist Dennis Schumacher, ich studiere Wirtschaftsinformatik an der{" "}
              <strong>Hochschule Kempten</strong>. Im Rahmen meiner Bachelorarbeit
              beschäftige ich mich mit der{" "}
              <strong>Personal- und Einsatzplanung in Gleitschirmflugschulen</strong>.
            </p>

            <p>
              Besonders interessiert mich dabei, wie Flugschulen mit{" "}
              <strong>freien Mitarbeitenden</strong> zusammenarbeiten – also Lehrkräften,
              Fahrerinnen und Fahrern oder Assistentinnen und Assistenten, die oft parallel
              für mehrere Schulen tätig sind und deren Einsätze sich wetterabhängig und
              kurzfristig ändern können.
            </p>

            <p>
              Aus dieser komplexen Situation ergeben sich häufig organisatorische
              Herausforderungen – etwa bei der Abstimmung von Terminen, dem Finden von
              Ersatz oder dem Überblick über laufende Einsätze.
            </p>

            <p>
              Ziel meiner Arbeit ist es, eine <strong>digitale Plattform</strong> zu
              konzipieren, die sowohl Flugschulen als auch freien Mitarbeitenden hilft,
              ihre Einsätze <strong>einfacher, transparenter und zeitsparender</strong> zu
              planen und zu koordinieren.
            </p>

            <p>
              Mit dieser Umfrage möchte ich besser verstehen, wie die Einsatzplanung
              derzeit abläuft, wo es zu Schwierigkeiten kommt und welche Funktionen eine
              digitale Lösung für Sie am nützlichsten machen würden.
            </p>

            <p>
              Ich freue mich außerdem, wenn Sie den Link zur Umfrage an Kolleginnen und
              Kollegen oder freie Mitarbeitende weitergeben – je mehr Rückmeldungen ich
              erhalte, desto genauer kann ich die Lösung später ausrichten.
            </p>

            <p>
              <strong>Dankeschön!</strong>
            </p>
          </div>
        </div>

        {/* Info Panel */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "0.9rem",
            padding: "1rem 1.1rem",
            marginBottom: "1.5rem",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <p
            style={{
              fontWeight: 600,
              marginBottom: "0.6rem",
              fontSize: "1rem",
            }}
          >
            Worum geht es in dieser Umfrage?
          </p>

          <ul
            style={{
              paddingLeft: "1.1rem",
              lineHeight: 1.6,
              fontSize: "0.9rem",
              listStyleType: "disc",
            }}
          >
            <li>Wie Gleitschirmflugschulen derzeit Einsätze und Personal planen</li>
            <li>
              Welche Herausforderungen dabei auftreten (z. B. Wetter, Ausfälle,
              kurzfristige Änderungen)
            </li>
            <li>
              Wie eine gemeinsame Plattform Schulen <i>und</i> Mitarbeitende unterstützen
              könnte
            </li>
          </ul>
        </div>

        {/* Datenschutz / Hinweis */}
        <div
          style={{
            marginBottom: "1.2rem",
            fontSize: "0.7rem",
            opacity: 0.8,
            lineHeight: 1.4,
          }}
        >
          Die Teilnahme ist freiwillig. Die Antworten werden ausschließlich im Rahmen der
          Bachelorarbeit verwendet und nicht an Dritte weitergegeben. Mit dem Klick auf
          einen der folgenden Buttons stimmen Sie der Teilnahme zu.
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
          }}
        >
          <a
            href={FSsurveyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#3b82f6",
              color: "white",
              padding: "0.65rem 1.1rem",
              borderRadius: "0.5rem",
              fontWeight: 600,
              textDecoration: "none",
              flex: "1 1 180px",
              textAlign: "center",
            }}
          >
            Zur Umfrage – Flugschulen
          </a>

          <a
            href={SsurveyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#3b82f6",
              color: "white",
              padding: "0.65rem 1.1rem",
              borderRadius: "0.5rem",
              fontWeight: 600,
              textDecoration: "none",
              flex: "1 1 180px",
              textAlign: "center",
            }}
          >
            Zur Umfrage – Mitarbeitende
          </a>
        </div>

        {/* Contact */}
        <p style={{ marginTop: "1.2rem", fontSize: "0.7rem", opacity: 0.5 }}>
          Fragen? Kontakt:{" "}
          <a
            href="mailto:mail@schumacherdennis.de"
            style={{ color: "white", textDecoration: "underline" }}
          >
            mail@schumacherdennis.de
          </a>
        </p>
      </div>
    </main>
  );
}
