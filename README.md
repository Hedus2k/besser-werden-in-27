# Pfote drauf!

Eine kleine Ziele-App für unsere Gruppe: drei Tagesziele und je ein Wochen-, Monats- und Halbjahresziel, dazu Punkte, Fotos und geteilte Trainings und Rezepte.

- `index.html` (Aussehen), `app.js` (Ablauf), `waschbaer.js` (Figur und Kleidung), `spiel.js` (Quests und Szenen), `rezepte.js`, `training.js`
- `lib/`: Supabase-Client und Schriften, fest eingebunden
- Login, Daten und Dateien liegen bei Supabase. Der Schlüssel in `app.js` ist der öffentliche; den Zugriff regeln die Regeln in der Datenbank.
- `klang.js` und `sounds/`: Klänge, mit ElevenLabs erzeugt
