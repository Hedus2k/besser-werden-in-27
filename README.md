# Besser werden in 27

Eine kleine Ziele-App für unsere Gruppe: drei Tagesziele und je ein Wochen-, Monats- und Halbjahresziel, dazu Punkte, Fotos und geteilte Trainings und Rezepte.

- `index.html`: die ganze App, ohne Build-Schritt
- `lib/`: Supabase-Client und Schriften, fest eingebunden
- Login, Daten und Dateien liegen bei Supabase. Der Schlüssel in `index.html` ist der öffentliche; den Zugriff regeln die Regeln in der Datenbank.
