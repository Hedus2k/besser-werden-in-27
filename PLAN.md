# Plan fürs Spiel

Jedes Level hat 65 Quests zu je 3 Punkten (195 Punkte). Ein Quartal pro Level. Wer länger braucht, spielt sein Level zu Ende.

Die Hauptfigur ist ein Waschbär, der **allein** durch die Gegend streift und ein warmes Zuhause sucht. Keine Oma, keine Geschwister. Unterwegs findet er Freunde (Willi, Manfred, Bruno) und Zettel mit einem Pfotenabdruck.

- **Level 1 (Januar bis März), fertig:** Tunnel, Maulwurf Manfred, Vorgarten, Haustür.
- **Level 2 (April bis Juni):** Staubsauger im Flur, Kühlschrank und Katze, Verstecken, Finale im Wohnzimmer. Der Bewohner hat schwarze Haare und sagt „Oha“, wenn er den Waschbären zum ersten Mal sieht. Am Ende flieht er nach oben.
- **Level 3 (Juli bis September):** Das Erdgeschoss wird zur Höhle: Tisch zerbeißen, Mooslager, Holzhöhle, Waschplatz, Einweihung. Der Staubsauger ist gezähmt.
- **Level 4 (Oktober bis Dezember):** Die große Liebe: Er lernt das Waschbärmädchen kennen, von dem die Zettel stammen könnten: schick machen, anlocken im Garten, Tanzduell, erstes Date, Silvester auf dem Dach.

Ton: lieb und niedlich, nie verletzend, niemand verliert Fortschritt.
Neue Quests kommen in `spiel.js`, die Rechnung dort muss zu `private.coins` in der Datenbank passen.

Beim Veröffentlichen die Versionsnummer `?v=` der Skripte in index.html erhöhen, damit Handys keine alten und neuen Dateien mischen.

Serie: Tagessterne am Stück ab 1.1., ein Joker je Monat, Vortag nachtragbar, Pausentage (Tabelle pauses) zählen nicht. Nur für einen selbst sichtbar.

Gruppe: Karte (weg.js) zeigt jeden auf seiner Quest in Level 1, darunter Rangliste gesamt oder Woche, ohne Belohnung. Für Level 2 braucht es eine neue Karte (Haus von innen).

Tunnel: vier Schichten (ERDE/LAGE in spiel.js), zufällige Besucher (GAST) und Reaktionen beim Antippen (TIPP). Reine Optik, ohne Einfluss auf Punkte.

Abhaken: Monat und Etappe ab dem 20., Halbjahr ab 1.6. bzw. 1.12. Die Regel steht doppelt: fruehstens() in app.js und private.tick_fill in der Datenbank.

Journal: Tabellen habits und habit_days, nur für einen selbst lesbar, ohne Punkte, 7 Tage nachtragbar, höchstens 10 Gewohnheiten.

Silvester: party.js zeigt bis 1.1.2027, 0 Uhr den Countdown. Die Datenbankfunktion start_in entscheidet, wer gesperrt ist. Waschbär und Einladungscode neuer Leute liegen bis zum Beitritt in den Kontodaten (user_metadata). Danach kann alles davon raus.

Zurück: zurueck.js legt für jede offene Ebene einen Eintrag in den Browserverlauf. Welche Ebenen es gibt, steht in ebenen() in app.js. Neue Unterseiten und Formulare dort eintragen, sonst überspringt die Zurück-Taste sie.

Ziele mitzählen: goals.times (1 = einfacher Haken) und goals.unit, Zwischenstände in goal_counts. Die App ruft nur zaehlen() auf, die Datenbank setzt den Haken selbst, wenn alles voll ist. Monat und Halbjahr: Punkte trotzdem erst ab dem frühesten Tag. Außerhalb vom 1. bis 3. darf man nur von 1 auf eine Anzahl wechseln (private.set_times).
Steht eine Zahl im Zieltitel (errate() in app.js), wird das Ziel beim Speichern von selbst zum Mitzählen.
goals.times ist die Zahl der Klicks, goals.step der Wert pro Klick (500 € = 50 x 10).

Trainingsfiguren: figuren.js zeichnet auf den Gelenkpunkten aus Training.E den eigenen Waschbären (bar) und den Muskel-Trainer (muskel). Neue Übungen brauchen dort einen Eintrag in MUS (welche Muskeln leuchten).

Krafttraining: kraft.js enthält Übungen mit Hantel (h…) und Band (b…), die Pläne und Stufen. Der Ablauf mit Sätzen steht in kraftplayer() in app.js. Jeder Satz wird sofort in kraft_saetze gespeichert, nur für einen selbst lesbar.
Erste Woche: Das Wochenziel läuft einmalig bis So 10.1.2027, danach immer Mo bis So. Steht doppelt: NEUSTART in app.js und private.period. Rangliste und Sterne nehmen die echte Kalenderwoche (montag()).
Münzen: Start 10, Tagesstern 3, Wochenziel 5, Monatsziel 10, nach dem Level jeder Punkt eine. Steht doppelt: journey() in spiel.js und private.coins.
Kleiderschrank: Reiter über r in WB.ITEMS (o Outfit, m Monat, e Einzelteil, f Farbe, v verdient), ab = Verkaufsstart, von = Original. Preise stehen doppelt: waschbaer.js und private.shop. Neue Monatsware für März bis Ende Februar zeichnen. Verdientes vergibt verdient() in der Datenbank.
Etappen: group_stages() gibt der Gruppe die Etappentexte, außer das Halbjahresziel ist privat.
