export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="text-center space-y-4 max-w-xl">
        <h1 className="text-4xl font-bold">schirmschumi.de</h1>
        <p className="text-slate-300 text-lg leading-relaxed">
          Diese Seite befindet sich derzeit noch im Aufbau und dient als
          Platzhalter im Rahmen meiner Bachelorarbeit.
        </p>
        <p className="text-slate-400 text-sm">
          Wenn Sie an der Umfrage zur digitalen Personalplanung in
          Gleitschirmflugschulen teilnehmen möchten, klicken Sie bitte auf den
          folgenden Button:
        </p>
        <a
          href="/consent"
          className="inline-block bg-blue-500 hover:bg-blue-600 transition-colors px-5 py-2.5 rounded-lg font-medium"
        >
          Zur Umfrage
        </a>
      </div>
    </div>
  );
}
