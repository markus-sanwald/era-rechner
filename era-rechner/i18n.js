"use strict";

const TRANSLATIONS = {
  de: {
    // Page
    pageTitle: "ERA Entgeltrechner {year} \u2013 IG Metall Gehaltsrechner",
    title: "IG Metall Gehaltsrechner",
    subtitle: "Gehaltsrechner Metall- und Elektroindustrie",
    subtitleWithYear: "ERA Entgeltrechner ${year} f\u00fcr die Metall- und Elektroindustrie",
    headerDisclaimer: "Unabh\u00e4ngiges Open-Source-Projekt \u2013 kein offizielles Angebot der IG Metall.",
    ariaLabel: "Gehaltsrechner",
    sectionTarif: "Dein Tarif",
    sectionArbeitszeit: "Arbeitszeit & Zulage",
    breakdownSum: "Summe Jahresbrutto",
    nettoTitle: "Netto-Sch\u00e4tzung",
    resultsPlaceholder: "W\u00e4hle Tarifgebiet, Entgeltgruppe und Stufe, um dein Gehalt zu berechnen.",

    // Form labels
    labelYear: "Tarifjahr",
    labelRegion: "Bundesland / Tarifgebiet",
    labelGrade: "Entgeltgruppe (EG)",
    labelStep: "Stufe",
    labelHours: "Wöchentliche Arbeitszeit",
    labelStartDate: "Eintrittsdatum",
    labelTZugADaysOff: "T-ZUG A als freie Tage nehmen",
    labelBonus: "Leistungszulage",
    labelEinmalzahlung: "Einmalzahlung ${monat} ${year}",
    einmalzahlungStufen: ["Rendite unter 2,3\u00a0%", "Rendite 2,3\u20134,6\u00a0%", "Rendite über 4,6\u00a0%"],
    einmalzahlungKeine: "keine (z.\u00a0B. schon 2026 ausgezahlt)",
    hintEinmalzahlung: "Hängt von der Nettoumsatzrendite deines Unternehmens ab. Mindestens 150\u00a0€; bei Teilzeit anteilig.",
    labelSonderzahlung: "Sonderzahlung / Gewinnbeteiligung (j\u00e4hrlich)",
    labelFreiwilligeZulage: "Freiwillige monatliche Zulage",
    labelWeihnachtsgeldManuell: "Weihnachtsgeld-Satz manuell übersteuern",
    labelWeihnachtsgeldManuellSatz: "Weihnachtsgeld-Satz",

    // Rückfrage bei abgesenkter Stundenzahl im Tarifgebiet Ost
    labelBaseHours: "Grundarbeitszeit",
    labelExtraHours: "Mehr-/Minderstunden",





    // Hinweise zu Tarifgebieten mit abweichender Grundarbeitszeit / Weihnachtsgeld-Staffel
    hintOst38: "Die Grundarbeitszeit ist die wöchentliche Vollzeit in deinem Betrieb – sie verändert das Monatsentgelt nicht. Nur Mehr-/Minderstunden wirken anteilig darauf.",
    hintBerlin: "Die Grundarbeitszeit ist die wöchentliche Vollzeit in deinem Betrieb – sie verändert das Monatsentgelt nicht. Nur Mehr-/Minderstunden wirken anteilig darauf.",
    hintMV: "Die Grundarbeitszeit ist die wöchentliche Vollzeit in deinem Betrieb – sie verändert das Monatsentgelt nicht. Nur Mehr-/Minderstunden wirken anteilig darauf.",
    tooltipGrundOst: "Tariflich sind im Tarifgebiet Ost 38 Wochenstunden vorgesehen – bei identischem Tabellenentgelt wie im Westen. Seit 2021 haben viele Betriebe stufenweise auf 35 Stunden abgesenkt, und zwar bei vollem Lohnausgleich. Unbezahlte Mehrarbeit aus einer Zukunftsvereinbarung trägst du nicht hier ein, sondern unter „Weitere Optionen“.",
    tooltipGrundBerlin: "Berlin/Brandenburg umfasst zwei Tarifgebiete: TG I (ehemals Berlin-West) mit 35 Wochenstunden und TG II (Berlin-Ost und Brandenburg) mit 38 – bei identischem Tabellenentgelt. Unbezahlte Mehrarbeit aus einer Zukunftsvereinbarung trägst du nicht hier ein, sondern unter „Weitere Optionen“.",
    tooltipGrundMV: "Tariflich sind in Mecklenburg-Vorpommern 38 Wochenstunden vorgesehen, in Schleswig-Holstein und NW-Niedersachsen 35 – bei gleicher Entgelttabelle. Die Absenkung auf 35 Stunden läuft in MV nur mit teilweiser Kompensation. Unbezahlte Mehrarbeit aus einer Zukunftsvereinbarung trägst du nicht hier ein, sondern unter „Weitere Optionen“.",
    tooltipMehrstunden: "Abweichung von der Grundarbeitszeit: Teilzeit als negativer Wert, Mehrarbeit als positiver. Das Entgelt wird anteilig berechnet – 35 h Grundarbeitszeit minus 7 h ergeben also 80 % des Tabellenentgelts.",

    // Datepicker
    dpMonths: ["Januar", "Februar", "M\u00e4rz", "April", "Mai", "Juni",
               "Juli", "August", "September", "Oktober", "November", "Dezember"],
    dpWeekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    dpToday: "Heute",
    dpClear: "L\u00f6schen",

    // Placeholders
    placeholder: "Bitte w\u00e4hlen\u2026",

    // Year option
    yearOption: "ab ${datum}",

    // Year notice
    yearNoticePreliminary: "Die Werte ab ${datum} sind vorläufig und können sich noch ändern.",
    yearNoticeAbschluss2026: "Sie sind aus dem Tarifabschluss vom 26.11.2026 hochgerechnet (Pilotabschluss Baden-Württemberg/NRW). Die offiziellen Entgelttabellen liegen noch nicht vor.",
    uebernahmeJa: "${region} hat den Abschluss übernommen (Stand ${stand}).",
    uebernahmeOffen: "Für ${region} steht die Übernahme noch aus – gerechnet wird mit der Annahme, dass der Abschluss übernommen wird (Stand ${stand}).",
    uebernahmeUebersicht: "Übernommen haben ihn bisher ${anzahl} von ${gesamt} Tarifgebieten; für die übrigen ist die Übernahme angenommen (Stand ${stand}).",
    uebernahmeAlle: "Er gilt in allen Tarifgebieten (Stand ${stand}).",
    labelVereinbarung: "Betriebliche Zukunftsvereinbarung (TV Invest)",
    hintVereinbarung: "Falls dein Betrieb f\u00fcr Investitions- und Standortzusagen unbezahlte Mehrarbeit oder ein gek\u00fcrztes tarifliches Zusatzgeld (T-ZUG) vereinbart hat.",
    labelUnbezahlt: "Unbezahlte Mehrarbeit pro Woche",
    tooltipUnbezahlt: "Zus\u00e4tzliche Wochenstunden ohne Entgeltausgleich, z. B. 2,5 h (35 \u2192 37,5 h). Das Entgelt bleibt gleich, der Stundenlohn sinkt. Zählt zusätzlich zur eingestellten Wochen- bzw. Grundarbeitszeit.",
    labelKuerzung: "Tarifliches Zusatzgeld \u2013 davon ausgezahlt",
    kzVoll: "voll (100 %)",
    kzEntfaellt: "entf\u00e4llt (0 %)",
    kzHint: "Vereinbarung: ${pct} % ausgezahlt",
    kzHintNull: "Vereinbarung: entf\u00e4llt",
    vbTitle: "Dein Beitrag zur Vereinbarung",
    vbVerzicht: "Verzicht auf T-ZUG",
    vbMehrarbeit: "Unbezahlte Mehrarbeit",
    vbMehrarbeitDetail: "(${h} h/Woche \u2248 ${jahr} h/Jahr)",
    vbSumme: "Beitrag gesamt",
    vbAnteil: "(${pct} % deines Jahresbruttos ohne Vereinbarung)",
    vbNoteMehrarbeit: "Die Mehrarbeit ist mit deinem Stundenlohn ohne Mehrarbeit bewertet.",
    vbNote: "Werden die zugesagten Investitionen nicht umgesetzt, wird der Beitrag laut TV Invest zur\u00fcckerstattet.",
    vbNote8: "Mehr als 8 %: Der TV Invest sieht f\u00fcr Besch\u00e4ftigtenbeitr\u00e4ge h\u00f6chstens 8 % der Jahresentgelte vor \u2013 pr\u00fcfe die Vereinbarung deines Betriebs.",
    hourlySubIst: "bei ${h} h/Woche",
    compareUnbezahlt: "+${h} h unbez.",
    compareKuerzung: "T-ZUG gek\u00fcrzt",

    prelimBadge: "vorläufig",

    // Result
    resultMonthly: "Monatsentgelt (brutto)",
    resultMonthlySub: "ohne Sonderzahlungen",
    resultHourly: "Brutto-Stundenlohn",
    resultAnnual: "Bruttojahresgehalt (gesamt)",
    resultAvgMonthly: "Ø Monatsdurchschnitt (brutto)",
    resultAvgMonthlySub: "inkl. Sonderzahlungen",
    resultAvgMonthlyNetto: "Ø Monatsdurchschnitt (netto)",

    // Netto Estimate
    labelSteuerklasse: "Steuerklasse",
    steuerklasseNone: "\u2013 keine Angabe \u2013",
    steuerklasse1: "Steuerklasse 1 (ledig)",
    steuerklasse2: "Steuerklasse 2 (alleinerziehend)",
    steuerklasse3: "Steuerklasse 3 (verheiratet, Alleinverdiener)",
    steuerklasse4: "Steuerklasse 4 (verheiratet, Doppelverdiener)",
    steuerklasse5: "Steuerklasse 5 (verheiratet, Zweitverdiener)",
    steuerklasse6: "Steuerklasse 6 (Zweitjob)",
    labelKinder: "Kinderfreibetr\u00e4ge",
    labelKvMode: "Krankenversicherung",
    kvModeGkv: "Gesetzlich (GKV)",
    kvModePkv: "Privat (PKV)",
    labelKVZusatz: "KV-Zusatzbeitrag (%)",
    labelPkvBeitrag: "PKV-Monatsbeitrag (Eigenanteil)",
    hintPkvBeitrag: "Anteil nach AG-Zuschuss, inkl. privater Pflegeversicherung (Gesamtbeitrag minus Arbeitgeberzuschuss)",
    labelKirchensteuer: "Kirchensteuer",
    optionalToggle: "Weitere Optionen einblenden",
    optionalToggleHide: "Weitere Optionen ausblenden",
    nettoToggle: "Netto-Sch\u00e4tzung einblenden",
    nettoToggleHide: "Netto-Sch\u00e4tzung ausblenden",
    resultNettoMonthly: "Gesch\u00e4tztes monatliches Netto",
    resultNettoAnnual: "Gesch\u00e4tztes Jahresnetto",
    nettoHint: "\u2139 Grobe Sch\u00e4tzung auf Basis pauschaler Abzugss\u00e4tze. Kein Ersatz f\u00fcr eine individuelle Steuerberechnung.",

    // Breakdown
    breakdownTitle: "Aufschl\u00fcsselung",
    breakdownBase: "12 \u00d7 Monatsentgelt",
    breakdownUtZulage: "12 \u00d7 Leistungszulage",
    breakdownHolidayPay: "Urlaubsgeld",
    breakdownHolidayPayDetail: "(69\u00a0% eines ME)",
    breakdownXmasPay: "Weihnachtsgeld",
    breakdownXmasPayDetail: "(55\u00a0% eines ME)",
    breakdownTZugA: "T-ZUG A",
    breakdownTZugADetail: "(27,5\u00a0% eines ME)",
    breakdownTGeld: "T-Geld",
    breakdownTGeldDetail: "(18,4\u00a0% eines ME)",
    breakdownTZugB: "T-ZUG B",
    breakdownTZugBDetail: "(18,5\u00a0% v. Eckentgelt)",
    breakdownEinmalzahlung: "Einmalzahlung",
    einmalzahlungDetail: "(${monat} ${year})",
    einmalzahlungDetailTeilzeit: "(${monat} ${year}, anteilig)",
    tooltipEinmalzahlung: "Einmalzahlung aus dem Tarifabschluss vom 26.11.2026: 150, 300 oder 450\u00a0€ je nach Nettoumsatzrendite des Unternehmens, Auszahlung im März 2027 (kann ins Geschäftsjahr 2026 vorgezogen werden). Vorläufige Annahme: Teilzeit anteilig, Anspruch bei Beschäftigung im Auszahlungsmonat. Höhe unter „Weitere Optionen“ wählbar.",
    hintEinmalzahlungStichtag: "Kein Anspruch bei Eintritt nach dem ${datum} (vorläufige Annahme).",
    breakdownSonderzahlung: "Sonderzahlung",
    breakdownFreiwilligeZulage: "12 × Freiwillige Zulage",

    // Tooltips
    tooltipBase: "Tarifliches Monatsentgelt gem\u00e4\u00df ERA-Entgelttabelle. Es gilt f\u00fcr die Grundarbeitszeit deines Betriebs und wird nur durch Mehr-/Minderstunden anteilig ver\u00e4ndert.",
    tooltipUtZulage: "Freiwillige Leistungszulage des Arbeitgebers oberhalb des Tarifentgelts. Wird nicht bei Sonderzahlungen ber\u00fccksichtigt.",
    tooltipHolidayPay: "Zus\u00e4tzliches Urlaubsgeld, meist pauschal bis Ende Juni ausgezahlt. Berechnung auf Basis des tariflichen Monatsentgelts. Im Eintrittsjahr anteilig: 1/12 je vollem Besch\u00e4ftigungsmonat.",
    tooltipXmasPay: "Jahressonderzahlung im November. Der volle Satz (55\u00a0%) wird nach 36 Monaten Betriebszugeh\u00f6rigkeit erreicht. Vorher gestaffelt: 25\u00a0% (ab 6 Mon.), 35\u00a0% (ab 12 Mon.), 45\u00a0% (ab 24 Mon.).",
    tooltipTZugA: "Tarifliches Zusatzgeld A \u2013 Auszahlung im Juli. Kann alternativ in freie Tage umgewandelt werden (bis zu 8 Tage). Wird bei Umwandlung nicht ausgezahlt.",
    tooltipTGeld: "Transformationsgeld \u2013 Auszahlung im Juli zusammen mit T-ZUG\u00a0A. Dient der Finanzierung von Qualifizierung und Transformation in der Metall- und Elektroindustrie.",
    tooltipTZugB: "Tarifliches Zusatzgeld B \u2013 fester Betrag auf Basis des Eckentgelts der Region, unabh\u00e4ngig von der pers\u00f6nlichen Entgeltgruppe. Ab 2026: 26,5\u00a0% (vorher 18,5\u00a0%). Auszahlung im Februar.",

    // Chart
    chartTitle: "Bruttoverdienst nach Monaten",
    chartTitleNetto: "Nettoverdienst nach Monaten (Sch\u00e4tzung)",
    chartViewBrutto: "Brutto",
    chartViewNetto: "Netto",
    chartMonths: ["Jan", "Feb", "M\u00e4r", "Apr", "Mai", "Jun",
                  "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
    chartLabels: {
      monatsentgelt:      "Monatsentgelt",
      utZulage:           "Leistungszulage",
      freiwilligeZulage:  "Freiwillige Zulage",
      urlaubsgeld:        "Urlaubsgeld",
      tZugA:              "T-ZUG A",
      tGeld:              "T-Geld",
      tZugB:              "T-ZUG B",
      einmalzahlung:      "Einmalzahlung",
      weihnachtsgeld:     "Weihnachtsgeld"
    },

    // Dynamic labels
    holidayPayPct: "(${pct}\u00a0% eines ME)",
    holidayPayPctProRata: "(${pct}\u00a0% eines ME, anteilig ${monate}/12)",
    xmasPayPct: "(${pct}\u00a0% eines ME)",
    xmasPayNone: "(kein Anspruch)",
    xmasPayManual: "(manuell)",
    utZulagePct: "(${pct}\u00a0% v. ME)",
    tZugBPct: "(${pct}\u00a0% v. Eckentgelt)",

    // Hinweis bei fehlendem Anspruch wegen Wartefrist (T-ZUG A/B, T-Geld, Weihnachtsgeld)
    hintWartefrist: "Anspruch erst ab ${monate} Monaten Betriebszugeh\u00f6rigkeit (Stichtag ${datum}).",

    // Hinweis bei Eintrittsdatum in einem anderen Jahr als das gew\u00e4hlte Tarifjahr
    hintJahrMismatchOtherYearAvailable: "Das Eintrittsdatum liegt im Tarifjahr ${eintrittJahr}, berechnet wird aber f\u00fcr ${jahr}. Dadurch k\u00f6nnen Sonderzahlungen f\u00e4lschlich mit 0\u00a0\u20ac berechnet werden.",
    hintJahrMismatchSwitchBtn: "Jetzt auf Tarifjahr ${eintrittJahr} wechseln",
    hintJahrMismatchNoData: "F\u00fcr ${eintrittJahr} liegen noch keine Tarifdaten vor. Sonderzahlungen werden auf Basis der ${jahr}-Tabellenwerte gesch\u00e4tzt \u2013 Stichtage und Betriebszugeh\u00f6rigkeit werden aber bereits f\u00fcr ${eintrittJahr} berechnet.",


    // Regions (identity mapping for German)
    regions: {},

    // Steps (identity mapping for German)
    steps: {},

    // Step tooltips – erklären, wann welche Stufe greift.
    // Konkrete Wartezeiten nur für dokumentierte Grund-/Haupt-/Zusatzstufen-Systeme,
    // A/B/C und einfache Zusatzstufe nur allgemein.
    stepTooltips: {
      "nordmetall/Grundstufe": "Einstiegsstufe bei Neueinstellung. Der Aufstieg in die Hauptstufe erfolgt nach 6 Monaten (EG 2–4), 1 Jahr (EG 5–8) bzw. 2 Jahren (EG 9–11) in der Entgeltgruppe.",
      "sachsenanhalt/Grundstufe": "Reguläres Grundentgelt der Entgeltgruppe ohne zusätzliche Anforderungen. Die Zusatzstufe greift erst bei dauerhaft erweiterten Aufgaben oder Qualifikationen.",
      "berlin/Eingangsstufe": "Einstiegsstufe bis zur selbstständigen Ausführung der Tätigkeit. Der Aufstieg in die Hauptstufe erfolgt nach 6 Monaten (EG 2–4), 12 Monaten (EG 5–8) bzw. 24 Monaten (EG 9–13).",
      "berlin/Hauptstufe": "Reguläre Stufe nach der Wartezeit in der Eingangsstufe – 6 Monate (EG 2–4), 12 Monate (EG 5–8) bzw. 24 Monate (EG 9–13).",
      "osnabrueck/Eingangsstufe": "Einstiegsstufe bis zur selbstständigen Ausführung der Tätigkeit. Der Aufstieg in die Hauptstufe erfolgt nach 1 Jahr (EG 2–4), 2 Jahren (EG 5–8) bzw. 3 Jahren (EG 9–12).",
      "osnabrueck/Hauptstufe": "Reguläre Stufe nach der Wartezeit in der Eingangsstufe – 1 Jahr (EG 2–4), 2 Jahre (EG 5–8) bzw. 3 Jahre (EG 9–12).",
      "Hauptstufe":     "Reguläre Stufe nach der Wartezeit in der Grund- bzw. Eingangsstufe – 6 Monate (EG 2–4), 1 Jahr (EG 5–8) bzw. 2 Jahre (EG 9–11). Bei Höhergruppierung wird in der Regel direkt die Hauptstufe gezahlt.",
      "Zusatzstufe 1":  "Zusätzliche Stufe oberhalb der Hauptstufe. Der Aufstieg erfolgt anforderungs- bzw. leistungsbezogen (z. B. Flexibilität, Verantwortung, Zusammenarbeit) – nicht automatisch nach Zeit.",
      "Zusatzstufe 2":  "Zusätzliche Stufe oberhalb der Hauptstufe. Der Aufstieg erfolgt anforderungs- bzw. leistungsbezogen (z. B. Flexibilität, Verantwortung, Zusammenarbeit) – nicht automatisch nach Zeit.",
      "Zusatzstufe 3":  "Zusätzliche Stufe oberhalb der Hauptstufe. Der Aufstieg erfolgt anforderungs- bzw. leistungsbezogen (z. B. Flexibilität, Verantwortung, Zusammenarbeit) – nicht automatisch nach Zeit.",
      "1. Zusatzstufe": "Zusätzliche Stufe oberhalb der Hauptstufe. Der Aufstieg erfolgt anforderungs- bzw. leistungsbezogen (z. B. Flexibilität, Verantwortung, Zusammenarbeit) – nicht automatisch nach Zeit.",
      "2. Zusatzstufe": "Zweite Zusatzstufe für ausgeprägtes besonderes betriebliches Wissen oberhalb der 1. Zusatzstufe – anforderungsbezogen, nicht automatisch nach Zeit.",
      "bayern/Stufe A": "Einstiegsstufe bei Ein- oder Umgruppierung.",
      "bayern/Stufe B": "Wird nach Tätigkeitszeit in der Entgeltgruppe erreicht: 6 Monate (EG 2–4), 12 Monate (EG 5–8) bzw. 18 Monate (EG 9–12).",
      "bayern/Stufe C": "Nur in EG 4. Wird gezahlt, wenn die übertragenen Aufgaben erkennbar höhere Anforderungen erfüllen, die noch nicht für die nächste Entgeltgruppe ausreichen.",
      "niedersachsen/Stufe A": "Einarbeitungsstufe bis zur selbstständigen Ausführung der Tätigkeit – in der Regel 6 Monate, in EG 5–13 in der Regel 12 Monate.",
      "niedersachsen/Stufe B": "Gilt ab der selbstständigen Ausführung der übertragenen Tätigkeit.",
      "niedersachsen/Stufe C": "Wird gezahlt, wenn die Gesamttätigkeit über das Anforderungsniveau der Entgeltgruppe hinausgeht, aber noch nicht für die nächste Entgeltgruppe ausreicht.",
      "Zusatzstufe":    "Die Zusatzstufe wird gezahlt, wenn dauerhaft eine zusätzliche Tätigkeit oder Qualifikation über die Anforderungen der Entgeltgruppe hinaus übernommen wird – nicht automatisch nach Betriebszugehörigkeit."
    },

    // Stufen-Erklärung im Info-Block der Regionsseiten (je Stufen-System)
    stepInfo: {
      "nordmetall":    "Neu eingestellte Beschäftigte starten in der Grundstufe und rücken nach 6 Monaten (EG 2–4), einem Jahr (EG 5–8) bzw. zwei Jahren (EG 9–11) in die Hauptstufe auf. Die Zusatzstufen 1–3 sind keine Zeitstufen: Sie werden gezahlt, wenn die Tätigkeit höhere Anforderungen an Flexibilität, Verantwortung und Zusammenarbeit stellt, ohne dass die nächste Entgeltgruppe erreicht wird.",
      "berlin":        "Neu eingestellte Beschäftigte starten in der Eingangsstufe und erreichen die Hauptstufe nach 6 Monaten (EG 2–4), 12 Monaten (EG 5–8) bzw. 24 Monaten (EG 9–13). Die 1. und 2. Zusatzstufe sind anforderungsbezogen: Sie werden bei zusätzlichen Anforderungen an Flexibilität, Verantwortung und Zusammenarbeit oberhalb der Hauptstufe gezahlt.",
      "osnabrueck":    "Neu eingestellte Beschäftigte starten in der Eingangsstufe und erreichen die Hauptstufe nach einem Jahr (EG 2–4), zwei Jahren (EG 5–8) bzw. drei Jahren (EG 9–12). Die Zusatzstufen 1–3 sind anforderungsbezogen: Sie werden bei höheren Anforderungen an Flexibilität, Verantwortung und Zusammenarbeit gezahlt, ohne dass die nächste Entgeltgruppe erreicht wird.",
      "bayern":        "Jede Tätigkeit startet in Stufe A (bei Ein- oder Umgruppierung). Stufe B wird nach 6 Monaten (EG 2–4), 12 Monaten (EG 5–8) bzw. 18 Monaten (EG 9–12) Tätigkeit in der Entgeltgruppe erreicht. Stufe C gibt es nur in EG 4 und wird gezahlt, wenn die Aufgaben höhere Anforderungen erfüllen, die noch nicht für die nächste Entgeltgruppe ausreichen.",
      "niedersachsen": "Stufe A gilt während der Einarbeitung bis zur selbstständigen Ausführung der Tätigkeit (in der Regel 6 Monate, in EG 5–13 in der Regel 12 Monate). Stufe B gilt ab der selbstständigen Ausführung. Stufe C wird gezahlt, wenn die Gesamttätigkeit über das Anforderungsniveau der Entgeltgruppe hinausgeht, aber noch nicht für die nächste reicht.",
      "sachsenanhalt": "Die Grundstufe ist das reguläre Grundentgelt der Entgeltgruppe. Die Zusatzstufe ist keine Zeitstufe: Sie wird gezahlt, wenn dauerhaft eine zusätzliche Tätigkeit oder Qualifikation über die Anforderungen der Entgeltgruppe hinaus übernommen wird.",
      "zusatz":        "Das Grundentgelt ist die reguläre Vergütung der Entgeltgruppe. Die Zusatzstufe ist keine Zeitstufe: Sie wird gezahlt, wenn dauerhaft eine zusätzliche Tätigkeit oder Qualifikation über die Anforderungen der Entgeltgruppe hinaus übernommen wird."
    },

    // Compare
    compareSave: "Zum Vergleich merken",
    compareTitle: "Vergleich",
    compareDiff: "Differenz",
    compareCurrent: "Aktuell",
    compareBruttoMonthly: "Monatl.<br>Brutto",
    compareBruttoAnnual: "Jahres\u00ADbrutto",
    compareNettoMonthly: "Monatl.<br>Netto",
    compareNettoAnnual: "Jahres\u00ADnetto",
    compareReset: "Vergleich zur\u00fccksetzen",

    // Contact Form
    contactTitle: "Kontakt",
    contactIntro: "Anregungen, Fehler oder Feedback? Schreib mir eine Nachricht:",
    contactName: "Name",
    contactEmail: "E-Mail",
    contactSubject: "Betreff",
    contactSubjectFeedback: "Feedback",
    contactSubjectBug: "Fehler melden",
    contactSubjectFeature: "Verbesserungsvorschlag",
    contactSubjectOther: "Sonstiges",
    contactMessage: "Nachricht",
    contactSend: "Nachricht senden",
    contactSuccess: "Danke f\u00fcr deine Nachricht! Sie wurde erfolgreich gesendet.",

    // SEO Content
    seoTitle: "IG Metall Gehaltsrechner 2026 \u2013 Tariflohn in der Metall- und Elektroindustrie berechnen",
    seoText1: "Kostenloser, Open-Source IG Metall Gehaltsrechner auf Basis der Tariftabellen 2026 inkl. aller tariflichen Sonderzahlungen: Weihnachtsgeld, Urlaubsgeld, T-ZUG\u00a0A, Transformationsgeld und T-ZUG\u00a0B. Er unterst\u00fctzt alle 15 Tarifgebiete der Metall- und Elektroindustrie \u2013 von Baden-W\u00fcrttemberg bis Th\u00fcringen \u2013 und wird nach jeder Tarifrunde aktualisiert.",
    seoText2: "Die Tariftabellen unterscheiden sich je nach Bundesland und Entgeltgruppe (EG\u00a01 bis EG\u00a017). Mit unserem Rechner ermittelst du dein pers\u00f6nliches Jahresbrutto in Sekunden \u2013 inkl. anteiliger Berechnung bei Teilzeit und optionaler Leistungszulage.",
    seoDisclaimer: "Unabh\u00e4ngiges Open-Source-Projekt \u2013 kein offizielles Angebot der IG Metall.",

    // FAQ
    regionNavTitle: "IG Metall Tariftabelle 2026 \u2013 ERA Entgelttabellen nach Tarifgebiet",
    regionNavIntro: "W\u00e4hle dein Tarifgebiet f\u00fcr die vollst\u00e4ndige IG Metall Tariftabelle 2026 (ERA-Entgelttabelle) mit allen Entgeltgruppen und Sonderzahlungen:",
    regionNavTeaser: "Tipp: Auf den Tarifgebiet-Seiten findest du auch die Ausbildungsverg\u00fctung und Erkl\u00e4rungen, wann welche Entgeltstufe erreicht wird.",
    regionNavOverviewLink: "Alle Tarifgebiete im Vergleich \u2192",
    rpIntro: "Die ERA Entgelttabelle f\u00fcr das Tarifgebiet <strong>${region}</strong> listet alle ${count} Entgeltgruppen (EG) mit den monatlichen Grundentgelten nach dem IG Metall Tarifvertrag. G\u00fcltig f\u00fcr Vollzeit (35 Std./Woche). Mit dem Rechner kannst du dein individuelles Gehalt inkl. Teilzeit, Leistungszulage und Nettolohn berechnen.",
    rpTableHeading: "Entgelttabelle / Tariftabelle",
    rpBonusHeading: "Sonderzahlungen",
    rpCtaText: "Berechne dein pers\u00f6nliches Gehalt inkl. Teilzeit, Leistungszulage und Nettolohn:",
    rpCtaBtn: "Gehaltsrechner f\u00fcr ${region} \u00f6ffnen \u2192",
    ttoSubtitle: "Alle 15 Tarifgebiete im \u00dcberblick",
    ttoIntro: "Diese \u00dcbersicht zeigt die IG Metall Tariftabelle ${year} f\u00fcr alle 15 ERA-Tarifgebiete auf einen Blick: Anzahl der Entgeltgruppen sowie die Spannweite der monatlichen Grundentgelte von der niedrigsten bis zur h\u00f6chsten Entgeltgruppe (g\u00fcltig ab ${datum}, Vollzeit 35 Std./Woche). F\u00fcr die vollst\u00e4ndige Tabelle mit allen Entgeltgruppen, Stufen und Sonderzahlungen w\u00e4hle dein Tarifgebiet.",
    ttoTableHeading: "Tariftabelle ${year} im Vergleich",
    ttoChartHeading: "Grundentgelt-Spannen im Regionsvergleich",
    ttoChartCaption: "Grundentgelt von der niedrigsten bis zur höchsten Entgeltgruppe, ohne Sonderzahlungen. Sortiert nach Höchstwert.",
    ttoColRegion: "Tarifgebiet",
    ttoColEgCount: "Entgeltgruppen",
    ttoColFrom: "Grundentgelt ab",
    ttoColTo: "Grundentgelt bis",
    ttoCtaText: "Berechne dein pers\u00f6nliches Gehalt inkl. aller Sonderzahlungen und Nettolohn:",
    ttoCtaBtn: "Zum ERA Entgeltrechner \u2192",
    ttoBreadcrumb: "Tariftabelle",
    rpAllRegions: "Alle Tarifgebiete",
    rpSubtitle: "IG Metall Tariftabelle 2025 & 2026",
    rpValidFrom: "gültig ab ${datum}",
    rpPrelimSuffix: "vorläufig, hochgerechnet",
    rpStepInfoLabel: "Stufen:",
    rpBonusLabelUrlaubsgeld: "Urlaubsgeld",
    rpBonusLabelTZugA: "T-ZUG A",
    rpBonusLabelTGeld: "Transformationsgeld",
    rpBonusLabelTZugB: "T-ZUG B (Jahresbetrag)",
    rpBonusLabelWeihnachtsgeld: "Weihnachtsgeld",
    rpBonusOfMonthly: "des Monatsentgelts",
    rpBonusTZugANote: "oder bis zu 8 freie Tage",
    rpBonusTZugBNote: "des Eckentgelts (EG\u00a0${eg})",
    rpBonusTenure: "ab ${months} Monaten Betriebszugeh\u00f6rigkeit",
    rpAusbildungHeading: "Ausbildungsverg\u00fctung",
    rpAusbildungIntro: "Monatliche Ausbildungsverg\u00fctung (brutto) im Tarifgebiet <strong>${region}</strong> nach IG Metall Tarifvertrag:",
    rpAusbildungYearCol: "Ausbildungsjahr",
    rpAusbildungMonthlyCol: "Monatl. Brutto",
    rpAusbildungYear: "${year}. Jahr",
    rpAusbildungNote: "In Schmiedeberufen zus\u00e4tzlich 6,14\u00a0\u20ac, in Gie\u00dfereiberufen zus\u00e4tzlich 60\u00a0%.",
    faqTitle: "H\u00e4ufige Fragen zum ERA Rechner",
    faqCatAll: "Alle",
    faqCatBasics: "Grundlagen & Tarif",
    faqCatCalc: "Berechnung",
    faqCatProject: "\u00dcber das Projekt",
    faqShowMore: "Alle %n Fragen anzeigen",
    faqShowLess: "Weniger anzeigen",
    faqAusbildungQ: "Wie hoch ist die Ausbildungsverg\u00fctung in der Metall- und Elektroindustrie?",
    faqAusbildungA: "Die tarifliche Ausbildungsverg\u00fctung steigt mit jedem Ausbildungsjahr und unterscheidet sich je Tarifgebiet. 2026 liegt sie im ersten Ausbildungsjahr je nach Region bei rund 1.240\u20131.370\u00a0\u20ac und erreicht im vierten Jahr bis zu rund 1.560\u00a0\u20ac. Die genauen Betr\u00e4ge f\u00fcr dein Tarifgebiet findest du auf den jeweiligen <a href=\"#entgelttabellen\">Entgelttabellen-Unterseiten</a>.",
    faqStufenQ: "Was bedeuten die Entgeltstufen (z.\u00a0B. Grund-, Haupt- und Zusatzstufe oder Stufe A/B/C)?",
    faqStufenA: "Viele Tarifgebiete unterteilen jede Entgeltgruppe in Stufen, die sich nach Berufserfahrung bzw. zus\u00e4tzlichen Anforderungen richten. Wann genau welche Stufe erreicht wird, unterscheidet sich je Region \u2013 wir erkl\u00e4ren es direkt auf den Tarifgebiet-Seiten, z.\u00a0B. <a href=\"/entgelttabelle-bayern.html\">Bayern</a>, <a href=\"/entgelttabelle-berlin-brandenburg.html\">Berlin/Brandenburg</a>, <a href=\"/entgelttabelle-hamburg.html\">Hamburg/Unterweser</a>, <a href=\"/entgelttabelle-osnabrueck-emsland.html\">Osnabr\u00fcck-Emsland</a> oder <a href=\"/entgelttabelle-niedersachsen.html\">Niedersachsen</a>. Eine \u00dcbersicht aller Gebiete gibt es bei den <a href=\"#entgelttabellen\">ERA Entgelttabellen</a>.",
    faq1Q: "Was ist das ERA-Entgeltsystem der Metall- und Elektroindustrie?",
    faq1A: "Das Entgeltrahmenabkommen (ERA) ist das Entgeltsystem f\u00fcr die Metall- und Elektroindustrie in Deutschland. Es regelt die Eingruppierung in Entgeltgruppen (EG\u00a01\u201317, je nach Tarifgebiet) und wird zwischen den Arbeitgeberverb\u00e4nden und der IG Metall ausgehandelt. Die ERA-Entgelttabellen legen die monatlichen Grundentgelte f\u00fcr jede Entgeltgruppe und jedes Tarifgebiet fest.",
    faq2Q: "Wie aktuell sind die Entgelttabellen in diesem Rechner?",
    faq2A: "Der Rechner enth\u00e4lt die offiziellen ERA-Entgelttabellen f\u00fcr 2025 und 2026 (g\u00fcltig ab 01.04.2026) f\u00fcr alle 15 Tarifgebiete. Für 2027 und 2028 gibt es vorläufige Werte, hochgerechnet aus dem Tarifabschluss vom 26.11.2026. Die Werte werden nach jeder Tarifrunde zeitnah aktualisiert.",
    faqTariftabelleQ: "Was ist die IG Metall Tariftabelle 2026?",
    faqTariftabelleA: "\u201eTariftabelle\u201c und \u201eERA-Entgelttabelle\u201c bezeichnen dasselbe: die Tabelle der tariflichen Monatsentgelte in der Metall- und Elektroindustrie, gestaffelt nach Entgeltgruppe (EG\u00a01 bis EG\u00a017). Sie unterscheidet sich je Bundesland und Tarifgebiet. Die vollst\u00e4ndigen Werte deines Tarifgebiets findest du oben im Rechner oder auf den einzelnen <a href=\"#entgelttabellen\">Entgelttabellen-Unterseiten</a>.",
    faq2027Q: "Was bringt der Tarifabschluss 2026 f\u00fcr 2027 und 2028?",
    faq2027A: "Am 26. November 2026 haben sich IG Metall und Arbeitgeber in Baden-W\u00fcrttemberg und Nordrhein-Westfalen auf einen Pilotabschluss geeinigt. Auf Empfehlung des IG-Metall-Vorstands \u00fcbernehmen die \u00fcbrigen Tarifgebiete das Ergebnis: Bis zum 7. Dezember 2026 haben es Bayern, die Mittelgruppe (Hessen, Pfalz, Rheinland-Rheinhessen, Saarland), Th\u00fcringen, Niedersachsen, die K\u00fcste (Hamburg/Unterweser, Schleswig-Holstein/MV/NW-Niedersachsen), Osnabr\u00fcck-Emsland, Sachsen sowie Berlin/Brandenburg und Sachsen-Anhalt \u00fcbernommen. Der Rechner wendet den Abschluss in allen 15 Tarifgebieten an.<br><br><strong>Die Eckpunkte:</strong> Die ERA-Entgelte steigen zum 1. Mai 2027 um 2,0 % und zum 1. April 2028 um weitere 2,3 %. Im M\u00e4rz 2027 gibt es eine Einmalzahlung, deren H\u00f6he von der Nettoumsatzrendite des Unternehmens abh\u00e4ngt: mindestens 150 \u20ac, bei 2,3 bis 4,6 % Rendite 300 \u20ac, bei \u00fcber 4,6 % 450 \u20ac. Sie kann auch ins Gesch\u00e4ftsjahr 2026 vorgezogen werden. Auszubildende und dual Studierende erhalten ebenfalls eine Einmalzahlung. Die Laufzeit betr\u00e4gt 25 Monate bis zum 30. November 2028. Neu ist au\u00dferdem der Tarifvertrag f\u00fcr Investition und Besch\u00e4ftigung (TV Invest): Unternehmen, die in einer Perspektivvereinbarung Investitionen in deutsche Standorte und sichere Arbeitspl\u00e4tze zusagen und auf aktiven Personalabbau verzichten, d\u00fcrfen befristet Besch\u00e4ftigtenbeitr\u00e4ge von maximal 8 % der Jahresentgelte verwenden; daf\u00fcr k\u00f6nnen alle tariflichen Bausteine herangezogen werden. Werden die zugesagten Investitionen nicht umgesetzt, werden die Beitr\u00e4ge zur\u00fcckerstattet.<br><br><strong>So rechnet der Rechner (vorl\u00e4ufig):</strong> Die Tarifjahre 2027 und 2028 sind als \u201evorl\u00e4ufig\u201c gekennzeichnet. Entgelttabellen und Eckentgelt sind aus den Werten von 2026 hochgerechnet (+2,0 % bzw. +2,3 %, gerundet wie in den bisherigen Tabellen); f\u00fcr die Ausbildungsverg\u00fctungen sind dieselben Prozents\u00e4tze angenommen, in Bayern die dort vereinbarten Festbetr\u00e4ge (+30 \u20ac ab Mai 2027, +35 \u20ac ab April 2028). Urlaubsgeld, Weihnachtsgeld, T-ZUG A, T-ZUG B und T-Geld bleiben unver\u00e4ndert, weil der Abschluss dazu nichts Neues regelt. Wie bei jedem Tarifjahr rechnet der Rechner vereinfachend das ganze Jahr mit den erh\u00f6hten Werten, obwohl die Erh\u00f6hung 2027 erst ab Mai gilt. Die Einmalzahlung kannst du im Tarifjahr 2027 ausw\u00e4hlen (Standard: 150 \u20ac). Beitr\u00e4ge nach dem TV Invest \u2013 unbezahlte Mehrarbeit oder gek\u00fcrztes T-ZUG A/B \u2013 kannst du unter \u201eWeitere Optionen\u201c bei \u201eBetriebliche Zukunftsvereinbarung\u201c eintragen. Sobald die offiziellen Entgelttabellen vorliegen, werden die Werte ersetzt.",
    faq2026Q: "Was \u00e4ndert sich mit dem Tarifjahr 2026?",
    faq2026A: "Zum 1. April 2026 steigen die ERA-Grundentgelte in allen 15 Tarifgebieten um 3,1 %. Au\u00dferdem wird das T-ZUG B deutlich angehoben \u2013 von 18,5 % auf 26,5 % des Eckentgelts. Die \u00fcbrigen Sonderzahlungen bleiben unver\u00e4ndert: Urlaubsgeld (69 %, in NRW 72 %), Weihnachtsgeld (25\u201355 %), T-ZUG A (27,5 %) und Transformationsgeld (18,4 %).<br><br>Neu ist au\u00dferdem der Auszahlungszeitpunkt: T-ZUG B wird k\u00fcnftig im Februar ausgezahlt (bisher Juli) \u2013 im Tausch mit dem Transformationsgeld (T-Geld), das nun im Juli kommt. Eine m\u00f6gliche \u201eDifferenzierung\u201c (K\u00fcrzung oder Verschiebung in wirtschaftlich angeschlagenen Betrieben) betrifft seither nicht mehr das T-ZUG B, sondern das T-Geld \u2013 so bleibt T-ZUG B als soziale Komponente erhalten. W\u00e4hle im Rechner einfach das Tarifjahr 2026, um die neuen Werte zu sehen.",
    faq3Q: "Welche Sonderzahlungen sind im Jahresbrutto enthalten?",
    faq3A: "Das berechnete Bruttojahresgehalt enth\u00e4lt neben dem monatlichen Entgelt auch: Urlaubsgeld (69\u00a0% eines Monatsentgelts, in NRW 72\u00a0%), Weihnachtsgeld (25\u201355\u00a0% je nach Betriebszugeh\u00f6rigkeit), T-ZUG\u00a0A (27,5\u00a0%), Transformationsgeld (18,4\u00a0%) und T-ZUG\u00a0B (fester Betrag auf Basis des Eckentgelts). Alle Sonderzahlungen au\u00dfer T-ZUG\u00a0B berechnen sich auf Basis des Monatsentgelts inkl. Leistungszulage.",
    faq5Q: "Ist dies ein offizielles Angebot der IG Metall?",
    faq5A: "Nein. Dieser Rechner ist ein unabh\u00e4ngiges, kostenloses und werbefreies Open-Source-Projekt. Er basiert auf den \u00f6ffentlich verf\u00fcgbaren ERA-Entgelttabellen, ist jedoch kein offizielles Angebot der IG Metall oder eines Arbeitgeberverbandes. Alle Angaben ohne Gew\u00e4hr.",
    faq6Q: "Wie genau ist die Netto-Sch\u00e4tzung?",
    faq6A: "Die Netto-Sch\u00e4tzung ist eine N\u00e4herung auf Basis progressiver Lohnsteuers\u00e4tze und der aktuellen Sozialversicherungsbeitr\u00e4ge (inkl. Beitragsbemessungsgrenzen). Sie ersetzt keine individuelle Steuerberechnung \u2013 f\u00fcr verbindliche Werte empfehlen wir den offiziellen Lohnsteuerrechner des Bundesfinanzministeriums.",
    faq7Q: "F\u00fcr welche Bundesl\u00e4nder und Tarifgebiete gilt der Rechner?",
    faq7A: "Der Rechner unterst\u00fctzt alle 15 ERA-Tarifgebiete: Baden-W\u00fcrttemberg, Bayern, Berlin/Brandenburg, Hamburg/Unterweser, Hessen, Niedersachsen, Nordrhein-Westfalen, Osnabr\u00fcck-Emsland, Pfalz, Rheinland-Rheinhessen, Saarland, Sachsen, Sachsen-Anhalt, Schleswig-Holstein/MV/NW-Niedersachsen und Th\u00fcringen.",
    faq8Q: "Wie kann ich das Projekt unterst\u00fctzen?",
    faq8A: "Der Rechner ist kostenlos, werbefrei und wird in der Freizeit gepflegt. Wer das Projekt unterst\u00fctzen m\u00f6chte, kann das gerne \u00fcber eine kleine Spende via PayPal tun \u2013 das hilft, den Dienst langfristig am Laufen zu halten.",
    faq9Q: "Was ist der Unterschied zwischen T-ZUG A und T-ZUG B?",
    faq9A: "T-ZUG A beträgt 27,5 % eines Monatsentgelts und kann wahlweise als Geldleistung oder als bis zu 8 bezahlte freie Tage genommen werden. T-ZUG B ist ein jährlicher Festbetrag, der sich nach dem Eckentgelt der jeweiligen Region richtet – dem Grundentgelt der Referenz-Entgeltgruppe (meist EG 5, in Baden-Württemberg EG 7, in Osnabrück-Emsland EG 4, in NRW EG 8). Er ist damit unabhängig von der persönlichen Entgeltgruppe. Beide Zahlungen werden einmal jährlich ausgezahlt.",
    faqAnspruchQ: "Bekomme ich die Sonderzahlungen auch als Neueinsteiger?",
    faqAnspruchA: "Anspruch auf T-ZUG A, T-ZUG B und das Transformationsgeld (T-Geld) besteht erst nach sechs Monaten ununterbrochener Betriebszugeh\u00f6rigkeit. Ma\u00dfgeblich ist der jeweilige Auszahlungsmonat: T-ZUG A wird im Juli ausgezahlt (Stichtag 31. Juli, Eintritt also sp\u00e4testens 31. Januar). Bei T-Geld und T-ZUG B sind die Auszahlungsmonate ab 2026 getauscht: T-Geld kommt im Juli (Stichtag 31. Juli), T-ZUG B im Februar (Stichtag Ende Februar \u2013 Eintritt sp\u00e4testens Ende August des Vorjahres); bis 2025 war es umgekehrt. Das Urlaubsgeld funktioniert anders: Es h\u00e4ngt am Urlaubsanspruch und wird im Eintrittsjahr gezw\u00f6lftelt (1/12 je vollem Besch\u00e4ftigungsmonat). Wer z. B. am 1. September anf\u00e4ngt, hat Anspruch auf 4/12 des Urlaubsgeldes. Ausgezahlt wird dieser Anteil nicht im Juni (der pauschale Termin ist dann bereits vorbei), sondern mit den tats\u00e4chlich genommenen Urlaubstagen \u2013 z. B. im November/Dezember \u2013 oder zu Beginn des Folgejahres; bei Eintritt nach dem 1. Juli entsteht der Anspruch formal erst sechs Monate nach Eintritt, geht aber nicht verloren. Tipp: Trage dein Eintrittsdatum im Rechner ein, dann wird alles automatisch ber\u00fccksichtigt. Bleibt das Feld leer, geht der Rechner davon aus, dass du bereits l\u00e4nger als sechs Monate im Betrieb bist.",
    faq10Q: "Wie berechne ich mein ERA-Gehalt bei Teilzeit?",
    faq10A: "Das Teilzeitgehalt ergibt sich aus: Grundentgelt \u00d7 (tats\u00e4chliche Wochenstunden \u00f7 Grundarbeitszeit des Betriebs). Bei 28\u00a0Stunden in der Woche und 35\u00a0Stunden Vollzeit betr\u00e4gt das Entgelt also 80\u00a0% des Vollzeitwertes. Alle Sonderzahlungen wie Urlaubsgeld, Weihnachtsgeld und T-ZUG werden anteilig auf Basis dieses angepassten Monatsentgelts berechnet. Im Rechner einfach die gew\u00fcnschten Wochenstunden eintragen \u2013 alles wird automatisch umgerechnet. In den ostdeutschen Tarifgebieten betr\u00e4gt die tarifliche Vollzeit 38\u00a0Stunden statt 35; dort erscheint zus\u00e4tzlich das Feld \u201eGrundarbeitszeit des Betriebs\u201c, auf das sich die Teilzeitquote bezieht.",
    faq11Q: "Was bedeutet Leistungszulage und wie beeinflusst sie Sonderzahlungen?",
    faq11A: "Die Leistungszulage ist ein individueller prozentualer Aufschlag auf das tarifliche Grundentgelt (0\u201330\u00a0%), den der Arbeitgeber gew\u00e4hrt. Sie erh\u00f6ht nicht nur das monatliche Bruttogehalt, sondern wirkt sich auch auf Urlaubsgeld, Weihnachtsgeld, T-ZUG\u00a0A und Transformationsgeld aus, da diese als Prozentsatz des Monatsentgelts berechnet werden. Einzige Ausnahme: T-ZUG\u00a0B basiert auf dem Eckentgelt und ist von der pers\u00f6nlichen Leistungszulage unabh\u00e4ngig.",

    // Trust-Badges
    ariaTrust: "Vorteile des Rechners",
    trustOfficialTitle: "Offizielle Daten",
    trustOfficialText: "Basierend auf den offiziellen IG Metall Tarifabschlüssen 2025/2026 – regelmäßig aktualisiert.",
    trustPrivacyTitle: "100 % Datenschutz",
    trustPrivacyText: "Keine Speicherung, kein Tracking – alle Berechnungen laufen direkt in deinem Browser.",
    trustOpenSourceTitle: "Open Source",
    trustOpenSourceText: "Quellcode frei einsehbar auf GitHub (MIT-Lizenz) – transparent und nachprüfbar.",
    trustOpenSourceCta: "Auf GitHub ansehen →",
    trustAdFreeTitle: "Werbefrei",
    trustAdFreeText: "Unabhängiges Privatprojekt – kostenlos und ohne Werbung.",
    trustAdFreeCta: "Mit einer Spende unterstützen →",

    // Footer
    footerSource: "Quelle: IG Metall ERA-Entgelttabellen",
    footerDisclaimer: "Dies ist kein offizielles Angebot der IG Metall. Alle Angaben ohne Gew\u00e4hr.",
    footerFeedback: "Anregungen, Fehler oder Feedback? <a href=\"mailto:info@era-rechner.de\">info@era-rechner.de</a>",
    footerDonate: "Dieses Projekt ist werbefrei und open-source. Unterstütze es mit einer Spende via <a href=\"https://paypal.me/erarechner\" target=\"_blank\" rel=\"noopener noreferrer\">PayPal</a>.",
    footerHome: "ERA Entgeltrechner",
    footerContact: "Kontakt",
    footerImprint: "Impressum",
    footerPrivacy: "Datenschutz",
    footerGithub: "Quellcode auf GitHub",
    backToCalculator: "\u2190 Zur\u00fcck zum Rechner",
    sourceNote: "Quelle: <a href=\"https://www.igmetall.de/tarif\" target=\"_blank\" rel=\"noopener noreferrer\">ERA-Tarifvertrag der Metall- und Elektroindustrie (IG Metall)</a> &middot; Zuletzt gepr&uuml;ft: <time datetime=\"2026-12\">Dezember 2026</time>",

    // Glossar
    glossarTitle: "ERA Glossar",
    glossarSubtitle: "Begriffe der Metall- und Elektroindustrie erkl\u00e4rt",
    glossarHeading: "ERA-Begriffe von A\u00a0bis\u00a0Z",
    glossarIntro: "Das ERA-Entgeltsystem hat eigene Fachbegriffe. Hier findest du alle wichtigen Begriffe kurz erkl\u00e4rt \u2013 mit direktem Link zum <a href=\"/\">ERA Entgeltrechner</a>.",
    glossarCtaText: "Jetzt dein pers\u00f6nliches ERA-Gehalt berechnen:",
    glossarCtaBtn: "Zum ERA Entgeltrechner",
    gQ_betriebsz: "Betriebszugeh\u00f6rigkeit",
    gA_betriebsz: "Die Dauer der ununterbrochenen Zugeh\u00f6rigkeit zum Betrieb. Sie beeinflusst ma\u00dfgeblich den Weihnachtsgeld-Satz: Bis zu einem Jahr Zugeh\u00f6rigkeit erh\u00e4ltst du 25\u00a0%, ab einem Jahr 35\u00a0%, ab drei Jahren 45\u00a0% und ab f\u00fcnf Jahren 55\u00a0% eines Monatsentgelts. Ma\u00dfgeblicher Stichtag f\u00fcr die Berechnung ist der <strong>31.\u00a0Dezember des jeweiligen Tarifjahres</strong> \u2013 es z\u00e4hlt also die vollendete Betriebszugeh\u00f6rigkeit bis Jahresende, nicht der Auszahlungszeitpunkt im November. \u00dcber den Weihnachtsgeld-Satz hinaus entscheidet die Betriebszugeh\u00f6rigkeit auch \u00fcber den grunds\u00e4tzlichen Anspruch auf T-ZUG A, T-ZUG B und das Transformationsgeld (T-Geld): Diese gibt es erst nach sechs Monaten ununterbrochener Betriebszugeh\u00f6rigkeit. Ma\u00dfgeblich ist dabei jeweils der Auszahlungsmonat der Zahlung (T-ZUG A im Juli; T-Geld und T-ZUG B je nach Jahr im Juli bzw. Februar), nicht der 31. Dezember. Das Urlaubsgeld folgt dagegen der Zw\u00f6lftelung: Im Eintrittsjahr besteht anteiliger Anspruch von 1/12 je vollem Besch\u00e4ftigungsmonat. Im <a href=\"/\">ERA Rechner</a> wird die Betriebszugeh\u00f6rigkeit automatisch aus dem eingetragenen Eintrittsdatum berechnet.",
    gQ_eckentgelt: "Eckentgelt",
    gA_eckentgelt: "Das Grundentgelt der Referenz-Entgeltgruppe im jeweiligen Tarifgebiet – in den meisten Tarifgebieten EG 5, in Baden-Württemberg EG 7, in Osnabrück-Emsland EG 4 und in NRW EG 8. Das Eckentgelt ist ein zentraler Referenzwert im ERA-System: T-ZUG B richtet sich nach dem Eckentgelt – unabhängig davon, in welcher EG der Beschäftigte eingruppiert ist. Das Eckentgelt wird bei jeder Tarifrunde gemeinsam mit allen anderen Entgelttabellenwerten angehoben.",
    gQ_einmalzahlung: "Einmalzahlung",
    gA_einmalzahlung: "Ein einmaliger Betrag, der zus\u00e4tzlich zu den tabellenwirksamen Erh\u00f6hungen gezahlt wird und die Entgelttabelle nicht dauerhaft erh\u00f6ht. Mit dem Tarifabschluss vom 26.11.2026 gibt es im M\u00e4rz 2027 eine Einmalzahlung von 150, 300 oder 450 \u20ac \u2013 je nach Nettoumsatzrendite des Unternehmens (unter 2,3 %, 2,3\u20134,6 %, \u00fcber 4,6 %). Sie kann auch ins Gesch\u00e4ftsjahr 2026 vorgezogen werden; Auszubildende und dual Studierende erhalten ebenfalls eine Einmalzahlung. Im <a href=\"/\">ERA Rechner</a> kannst du die H\u00f6he im Tarifjahr 2027 ausw\u00e4hlen; bei Teilzeit wird sie vorl\u00e4ufig anteilig gerechnet.",
    gQ_eg: "Entgeltgruppe (EG)",
    gA_eg: "Die Einstufung eines Arbeitsplatzes in das ERA-Entgeltschema nach den Anforderungen der T\u00e4tigkeit (Wissen, Denken, Handlungsspielraum). Je nach Tarifgebiet gibt es EG\u00a01 bis EG\u00a012 (Bayern) oder EG\u00a01 bis EG\u00a017 (z.\u00a0B. Baden-W\u00fcrttemberg). Die Entgeltgruppe bestimmt das tarifliche Grundentgelt. Die Eingruppierung erfolgt durch Stellenbewertung, nicht nach dem Berufsbild.",
    gQ_era: "ERA \u2013 Entgeltrahmenabkommen",
    gA_era: "ERA steht f\u00fcr Entgeltrahmenabkommen und ist der Tarifvertrag, der das Entgeltsystem f\u00fcr Besch\u00e4ftigte in der Metall- und Elektroindustrie regelt. ERA wurde zwischen 2004 und 2009 in den meisten Tarifgebieten eingef\u00fchrt und ersetzte die fr\u00fcheren, getrennten Lohn- und Gehaltsrahmentarifvertr\u00e4ge. Es vereint gewerbliche Arbeitnehmer und Angestellte in einem einheitlichen System mit gemeinsamen Entgeltgruppen, Grundentgelten und Sonderzahlungen. Vertragspartner sind die <a href=\"https://www.igmetall.de\" target=\"_blank\" rel=\"noopener noreferrer\">IG Metall</a> und die Arbeitgeberverb\u00e4nde der Metall- und Elektroindustrie.",
    gQ_grundentgelt: "Grundentgelt",
    gA_grundentgelt: "Das in der ERA-Entgelttabelle festgelegte monatliche Bruttoentgelt f\u00fcr eine bestimmte Entgeltgruppe und Stufe. Es ist der Ausgangswert f\u00fcr alle weiteren Berechnungen: Leistungszulage, Urlaubsgeld, Weihnachtsgeld, T-ZUG\u00a0A und Transformationsgeld werden alle auf Basis des Grundentgelts (zzgl. Leistungszulage) ermittelt. Ausnahme: T-ZUG\u00a0B basiert auf dem Eckentgelt, nicht auf dem pers\u00f6nlichen Grundentgelt.",
    gQ_jahresbrutto: "Jahresbrutto",
    gA_jahresbrutto: "Die Summe aller Bruttoverg\u00fctungen eines Jahres. Im ERA-System setzt sich das Jahresbrutto zusammen aus: 12\u00a0\u00d7\u00a0Monatsentgelt (Grundentgelt + Leistungszulage) + Urlaubsgeld (69\u00a0%) + Weihnachtsgeld (25\u201355\u00a0%) + T-ZUG\u00a0A (27,5\u00a0%) + Transformationsgeld (18,4\u00a0%) + T-ZUG\u00a0B (Festbetrag). Der <a href=\"/\">ERA Entgeltrechner</a> berechnet das Jahresbrutto automatisch inkl. aller tariflichen Sonderzahlungen.",
    gQ_leistung: "Leistungszulage",
    gA_leistung: "Ein individueller prozentualer Aufschlag auf das tarifliche Grundentgelt, den der Arbeitgeber f\u00fcr \u00fcbertarifliche Leistung gew\u00e4hrt. Tariflich m\u00f6glich sind 0\u00a0bis 30\u00a0%. Die Leistungszulage erh\u00f6ht nicht nur das monatliche Bruttogehalt, sondern wirkt sich auch auf Urlaubsgeld, Weihnachtsgeld, T-ZUG\u00a0A und Transformationsgeld aus, da diese als Prozentsatz des Monatsentgelts berechnet werden. T-ZUG\u00a0B dagegen basiert auf dem Eckentgelt und ist von der pers\u00f6nlichen Leistungszulage unabh\u00e4ngig.",
    gQ_stufe: "Stufe (A\u2013E)",
    gA_stufe: "Innerhalb einer Entgeltgruppe gibt es in vielen Tarifgebieten Erfahrungsstufen A bis E (nicht in allen Regionen). Die Einreihung h\u00e4ngt von Betriebs- und Berufserfahrung ab. Stufe\u00a0A ist die Einstiegsstufe, Stufe\u00a0E die h\u00f6chste. Der Aufstieg von Stufe zu Stufe erfolgt in der Regel automatisch nach einer definierten Anzahl von Jahren in der jeweiligen Gruppe.",
    gQ_tarifabschluss: "Tarifabschluss 2026",
    gA_tarifabschluss: "Das Ergebnis der Metall-Tarifrunde 2026, erzielt am 26.11.2026 als Pilotabschluss in Baden-W\u00fcrttemberg und Nordrhein-Westfalen. Bis zum 07.12.2026 haben es alle \u00fcbrigen Tarifgebiete \u00fcbernommen, zuletzt Berlin/Brandenburg und Sachsen-Anhalt. Der ERA Rechner wendet es in allen Tarifgebieten an. Inhalt: +2,0 % ab 1.5.2027, +2,3 % ab 1.4.2028, eine Einmalzahlung von 150\u2013450 \u20ac im M\u00e4rz 2027 und ein neuer Tarifvertrag f\u00fcr Investition und Besch\u00e4ftigung (Investitionszusagen und Verzicht auf aktiven Personalabbau gegen befristete Besch\u00e4ftigtenbeitr\u00e4ge von maximal 8 % der Jahresentgelte, die zur\u00fcckerstattet werden, wenn die Investitionen ausbleiben). Laufzeit: 25 Monate bis 30.11.2028. Im <a href=\"/\">ERA Rechner</a> sind 2027 und 2028 bis zur Ver\u00f6ffentlichung der offiziellen Entgelttabellen als vorl\u00e4ufig hochgerechnet.",
    gQ_tarifgebiet: "Tarifgebiet",
    gA_tarifgebiet: "Der regionale Geltungsbereich eines ERA-Tarifvertrags. In Deutschland gibt es 15 ERA-Tarifgebiete: Baden-W\u00fcrttemberg, Bayern, Berlin/Brandenburg, Hamburg/Unterweser, Hessen, Niedersachsen, Nordrhein-Westfalen, Osnabr\u00fcck-Emsland, Pfalz, Rheinland-Rheinhessen, Saarland, Sachsen, Sachsen-Anhalt, Schleswig-Holstein/MV/NW-Niedersachsen und Th\u00fcringen. Jedes Tarifgebiet verhandelt eigenst\u00e4ndig und hat eigene Entgelttabellen \u2013 daher k\u00f6nnen die Grundentgelte zwischen Regionen abweichen.",
    gQ_teilzeit: "Teilzeit im ERA",
    gA_teilzeit: "Bei Teilzeit wird das Entgelt anteilig berechnet: Grundentgelt × (tatsächliche Wochenstunden ÷ tarifliche Vollzeit). Bei 35 Stunden Vollzeit und 28 Stunden pro Woche entspricht das 80 % des Vollzeitwerts. Alle prozentualen Sonderzahlungen (Urlaubsgeld, Weihnachtsgeld, T-ZUG A, Transformationsgeld) werden auf Basis dieses angepassten Monatsentgelts berechnet. Im <a href=\"/\">ERA Entgeltrechner</a> genügt es, die Wochenstunden einzutragen – alles wird automatisch umgerechnet. In den ostdeutschen Tarifgebieten beträgt die tarifliche Vollzeit 38 Stunden statt 35.",
    gQ_transformation: "Transformationsgeld (T-Geld)",
    gA_transformation: "Eine j\u00e4hrliche Sonderzahlung von 18,4\u00a0% eines Monatsentgelts, die ab 2024 gilt. Das Transformationsgeld wurde in der Tarifrunde 2021 vereinbart und soll Besch\u00e4ftigte beim Strukturwandel der Branche (Digitalisierung, Elektromobilit\u00e4t) unterst\u00fctzen. Es berechnet sich wie Urlaubsgeld und Weihnachtsgeld auf Basis des Monatsentgelts inklusive Leistungszulage. Ab 2026 wird das T-Geld im Juli ausgezahlt (zuvor im Februar, im Tausch mit dem T-ZUG B) und kann von Betrieben in wirtschaftlichen Schwierigkeiten „differenziert“ – also gekürzt oder verschoben – werden (bei einer Nettoumsatzrendite unter 2,3 %); diese Rolle übernahm es vom T-ZUG B. Anspruch besteht erst nach sechs Monaten ununterbrochener Betriebszugehörigkeit, gemessen zum Auszahlungsmonat: ab 2026 zum Stichtag 31. Juli (Eintritt spätestens 31. Januar), bis 2025 zum Stichtag Ende Februar. Im Rechner wird dies nur berücksichtigt, wenn ein Eintrittsdatum eingetragen ist.",
    gQ_tzugA: "T-ZUG A \u2013 Tarifliches Zusatzgeld A",
    gA_tzugA: "Eine j\u00e4hrliche Sonderzahlung von 27,5\u00a0% eines Monatsentgelts. Der Besch\u00e4ftigte kann w\u00e4hlen: entweder die Geldleistung oder bis zu 8 bezahlte freie Tage \u2013 allerdings nur unter bestimmten Voraussetzungen (z.\u00a0B. Pflege von Angeh\u00f6rigen, Kinderbetreuung unter 8 Jahren oder Schichtarbeit). T-ZUG\u00a0A berechnet sich auf Basis des Monatsentgelts inkl. Leistungszulage. Anspruch besteht erst nach sechs Monaten ununterbrochener Betriebszugeh\u00f6rigkeit zum Auszahlungszeitpunkt im Juli (Stichtag 31.\u00a0Juli, Eintritt sp\u00e4testens 31.\u00a0Januar). Im Rechner kann die Wahlm\u00f6glichkeit unter \u201eWeitere Optionen\u201c eingestellt werden; die 6-Monats-Regel greift nur, wenn ein Eintrittsdatum eingetragen ist.",
    gQ_tzugB: "T-ZUG B \u2013 Tarifliches Zusatzgeld B",
    gA_tzugB: "Ein j\u00e4hrlicher Festbetrag, der sich nach dem Eckentgelt des jeweiligen Tarifgebiets berechnet. T-ZUG\u00a0B ist f\u00fcr alle Besch\u00e4ftigten im Tarifgebiet gleich hoch \u2013 unabh\u00e4ngig von der pers\u00f6nlichen Entgeltgruppe oder Leistungszulage. Ab 2026 steigt T-ZUG B von 18,5 % auf 26,5 % des Eckentgelts und wird im Februar ausgezahlt (zuvor im Juli, im Tausch mit dem Transformationsgeld). Eine betriebliche \u201eDifferenzierung\u201c betrifft seither nicht mehr das T-ZUG B, sondern das Transformationsgeld \u2013 so bleibt T-ZUG B als soziale Komponente erhalten. Anspruch besteht erst nach sechs Monaten ununterbrochener Betriebszugehörigkeit, gemessen zum Auszahlungsmonat: ab 2026 zum Stichtag Ende Februar (Eintritt spätestens Ende August des Vorjahres), bis 2025 zum Stichtag 31. Juli. Im Rechner wird dies nur berücksichtigt, wenn ein Eintrittsdatum eingetragen ist. Bei Teilzeit wird T-ZUG\u00a0B anteilig gew\u00e4hrt.",
    gQ_urlaubsgeld: "Urlaubsgeld",
    gA_urlaubsgeld: "Eine j\u00e4hrliche Sonderzahlung von 69\u00a0% eines Monatsentgelts (in NRW 72\u00a0%), berechnet auf Basis des Monatsentgelts inklusive Leistungszulage. Tariflich ist das Urlaubsgeld ein Aufschlag von 50 % auf das Urlaubsentgelt <strong>je Urlaubstag</strong> \u2013 bei 30 Urlaubstagen ergibt das die rund 69 %. Es h\u00e4ngt damit am Urlaubsanspruch und kennt keinen Anspruchsstichtag: Im Eintrittsjahr gilt die <strong>Zw\u00f6lftelung</strong> (1/12 je vollem Besch\u00e4ftigungsmonat, z. B. Eintritt 1. September \u2192 4/12). Bei Eintritt nach dem 1. Juli entsteht der anteilige Anspruch formal erst sechs Monate nach Eintritt (also im Folgejahr), geht aber nicht verloren. Ausgezahlt wird das Urlaubsgeld mit der Urlaubsverg\u00fctung vor Urlaubsantritt \u2013 wer z. B. am 1. September eintritt und seine anteiligen Urlaubstage im November/Dezember nimmt, erh\u00e4lt es dann; sonst zu Beginn des Folgejahres. F\u00fcr die Belegschaft insgesamt wird es per Betriebsvereinbarung oft pauschal ausgezahlt, sp\u00e4testens zum 30.\u00a0Juni. Im <a href=\"/\">ERA Rechner</a> wird die Zw\u00f6lftelung automatisch ber\u00fccksichtigt, wenn ein Eintrittsdatum eingetragen ist.",
    gQ_weihnacht: "Weihnachtsgeld",
    gA_weihnacht: "Eine j\u00e4hrliche Sonderzahlung, deren H\u00f6he von der Betriebszugeh\u00f6rigkeit abh\u00e4ngt: 25\u00a0% (bis 1 Jahr), 35\u00a0% (1\u20133 Jahre), 45\u00a0% (3\u20135 Jahre) oder 55\u00a0% (ab 5 Jahren Zugeh\u00f6rigkeit) eines Monatsentgelts. In einigen Tarifgebieten gelten abweichende S\u00e4tze. Ma\u00dfgeblicher Stichtag f\u00fcr die Staffeleinordnung ist der <strong>31.\u00a0Dezember des Tarifjahres</strong>: Wer z.\u00a0B. am 15.\u00a0November eintritt, hat zum 31.\u00a0Dezember desselben Jahres noch keine 12\u00a0Monate Zugeh\u00f6rigkeit vollendet und erh\u00e4lt den Einsteigersatz von 25\u00a0%. Das Weihnachtsgeld wird \u00fcblicherweise im November ausgezahlt. Im Rechner wird der Satz anhand des eingetragenen Eintrittsdatums automatisch bestimmt.",
  },

  en: {
    // Page
    pageTitle: "ERA Salary Calculator {year} \u2013 IG Metall Pay Calculator",
    title: "IG Metall Pay Calculator",
    subtitle: "Pay Calculator for Metal and Electrical Industry",
    subtitleWithYear: "ERA Salary Calculator ${year} for the metal and electrical industry",
    headerDisclaimer: "Independent open-source project \u2013 not an official IG Metall service.",
    ariaLabel: "Salary Calculator",
    sectionTarif: "Your tariff",
    sectionArbeitszeit: "Working hours & bonus",
    breakdownSum: "Total annual gross",
    nettoTitle: "Net estimate",
    resultsPlaceholder: "Select tariff region, pay grade and step to calculate your salary.",

    // Form labels
    labelYear: "Tariff Year",
    labelRegion: "Federal State / Tariff Region",
    labelGrade: "Pay Grade (EG)",
    labelStep: "Step",
    labelHours: "Weekly Working Hours",
    labelStartDate: "Start Date",
    labelTZugADaysOff: "Take T-ZUG A as days off",
    labelBonus: "Performance Bonus",
    labelEinmalzahlung: "One-off payment ${monat} ${year}",
    einmalzahlungStufen: ["return below 2.3\u00a0%", "return 2.3\u20134.6\u00a0%", "return above 4.6\u00a0%"],
    einmalzahlungKeine: "none (e.g. already paid in 2026)",
    hintEinmalzahlung: "Depends on your company's net return on sales. At least €150; pro rata for part-time.",
    labelSonderzahlung: "Special Payment / Profit Sharing (annual)",
    labelFreiwilligeZulage: "Voluntary monthly allowance",
    labelWeihnachtsgeldManuell: "Manually override Christmas bonus rate",
    labelWeihnachtsgeldManuellSatz: "Christmas bonus rate",

    // Follow-up question when hours are below contractual full-time (eastern regions)
    labelBaseHours: "Base Weekly Hours",
    labelExtraHours: "Extra / Reduced Hours",





    // Notes on regions with a different base working time / Christmas bonus scale
    hintOst38: "Base weekly hours are the full-time week at your company – they do not change the monthly salary. Only extra or reduced hours affect it, pro rata.",
    hintBerlin: "Base weekly hours are the full-time week at your company – they do not change the monthly salary. Only extra or reduced hours affect it, pro rata.",
    hintMV: "Base weekly hours are the full-time week at your company – they do not change the monthly salary. Only extra or reduced hours affect it, pro rata.",
    tooltipGrundOst: "In the eastern collective region 38 weekly hours apply by collective agreement – with the same pay table as in the west. Since 2021 many companies have reduced this step by step to 35 hours, with full wage compensation. Enter unpaid extra hours from a company future agreement under “More options”, not here.",
    tooltipGrundBerlin: "Berlin/Brandenburg covers two collective regions: TG I (former West Berlin) with 35 weekly hours and TG II (East Berlin and Brandenburg) with 38 – with an identical pay table. Enter unpaid extra hours from a company future agreement under “More options”, not here.",
    tooltipGrundMV: "Mecklenburg-Vorpommern has 38 weekly hours by collective agreement, Schleswig-Holstein and north-western Lower Saxony 35 – with the same pay table. The reduction to 35 hours in MV comes with only partial compensation. Enter unpaid extra hours from a company future agreement under “More options”, not here.",
    tooltipMehrstunden: "Deviation from your base weekly hours: part-time as a negative value, extra work as a positive one. The salary is calculated pro rata – 35 h base minus 7 h therefore gives 80 % of the table value.",

    // Datepicker
    dpMonths: ["January", "February", "March", "April", "May", "June",
               "July", "August", "September", "October", "November", "December"],
    dpWeekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    dpToday: "Today",
    dpClear: "Clear",

    // Placeholders
    placeholder: "Please select\u2026",

    // Year option
    yearOption: "from ${datum}",

    // Year notice
    yearNoticePreliminary: "Values from ${datum} are preliminary and may still change.",
    yearNoticeAbschluss2026: "They are projected from the collective agreement of 26 Nov 2026 (pilot agreement Baden-Württemberg/NRW). The official salary tables have not been published yet.",
    uebernahmeJa: "${region} has adopted the agreement (as of ${stand}).",
    uebernahmeOffen: "${region} has not adopted the agreement yet – the values assume that it will be (as of ${stand}).",
    uebernahmeUebersicht: "So far ${anzahl} of ${gesamt} bargaining regions have adopted it; adoption is assumed for the others (as of ${stand}).",
    uebernahmeAlle: "It applies in all bargaining regions (as of ${stand}).",
    labelVereinbarung: "Company future agreement (TV Invest)",
    hintVereinbarung: "If your company has agreed unpaid extra hours or reduced collectively agreed extra pay (T-ZUG) in return for investment and site commitments.",
    labelUnbezahlt: "Unpaid extra hours per week",
    tooltipUnbezahlt: "Additional weekly hours without pay compensation, e.g. 2.5 h (35 \u2192 37.5 h). Pay stays the same, the hourly rate drops. Counts on top of the weekly or base hours set above.",
    labelKuerzung: "Collectively agreed extra pay (T-ZUG) \u2013 share paid out",
    kzVoll: "in full (100%)",
    kzEntfaellt: "none (0%)",
    kzHint: "Agreement: ${pct}% paid out",
    kzHintNull: "Agreement: not paid",
    vbTitle: "Your contribution to the agreement",
    vbVerzicht: "T-ZUG waived",
    vbMehrarbeit: "Unpaid extra hours",
    vbMehrarbeitDetail: "(${h} h/week \u2248 ${jahr} h/year)",
    vbSumme: "Total contribution",
    vbAnteil: "(${pct}% of your annual gross without the agreement)",
    vbNoteMehrarbeit: "The extra hours are valued at your hourly rate without them.",
    vbNote: "If the promised investments are not made, the contribution is refunded under TV Invest.",
    vbNote8: "More than 8%: TV Invest caps employee contributions at 8% of annual pay \u2013 check your company's agreement.",
    hourlySubIst: "at ${h} h/week",
    compareUnbezahlt: "+${h} h unpaid",
    compareKuerzung: "T-ZUG cut",

    prelimBadge: "preliminary",

    // Result
    resultMonthly: "Monthly Salary (gross)",
    resultMonthlySub: "excl. special payments",
    resultHourly: "Gross Hourly Wage",
    resultAnnual: "Gross Annual Salary (total)",
    resultAvgMonthly: "Avg. monthly (gross)",
    resultAvgMonthlySub: "incl. special payments",
    resultAvgMonthlyNetto: "Avg. monthly (net)",

    // Netto Estimate
    labelSteuerklasse: "Tax class",
    steuerklasseNone: "\u2013 not specified \u2013",
    steuerklasse1: "Tax class 1 (single)",
    steuerklasse2: "Tax class 2 (single parent)",
    steuerklasse3: "Tax class 3 (married, sole earner)",
    steuerklasse4: "Tax class 4 (married, dual income)",
    steuerklasse5: "Tax class 5 (married, secondary earner)",
    steuerklasse6: "Tax class 6 (second job)",
    labelKinder: "Child tax allowances",
    labelKvMode: "Health insurance",
    kvModeGkv: "Statutory (GKV)",
    kvModePkv: "Private (PKV)",
    labelKVZusatz: "Health ins. surcharge (%)",
    labelPkvBeitrag: "PKV monthly premium (employee share)",
    hintPkvBeitrag: "Share after employer subsidy, incl. private long-term care insurance (total premium minus employer subsidy)",
    labelKirchensteuer: "Church tax",
    optionalToggle: "Show more options",
    optionalToggleHide: "Hide more options",
    nettoToggle: "Show net estimate",
    nettoToggleHide: "Hide net estimate",
    resultNettoMonthly: "Estimated monthly net",
    resultNettoAnnual: "Estimated annual net",
    nettoHint: "\u2139 Rough estimate based on flat deduction rates. Not a substitute for individual tax calculation.",

    // Breakdown
    breakdownTitle: "Breakdown",
    breakdownBase: "12 \u00d7 Monthly Salary",
    breakdownUtZulage: "12 \u00d7 Performance Bonus",
    breakdownHolidayPay: "Holiday Pay",
    breakdownHolidayPayDetail: "(69\u00a0% of monthly)",
    breakdownXmasPay: "Christmas Bonus",
    breakdownXmasPayDetail: "(55\u00a0% of monthly)",
    breakdownTZugA: "T-ZUG A",
    breakdownTZugADetail: "(27.5\u00a0% of monthly)",
    breakdownTGeld: "T-Geld",
    breakdownTGeldDetail: "(18.4\u00a0% of monthly)",
    breakdownTZugB: "T-ZUG B",
    breakdownTZugBDetail: "(18.5\u00a0% of base salary)",
    breakdownEinmalzahlung: "One-off payment",
    einmalzahlungDetail: "(${monat} ${year})",
    einmalzahlungDetailTeilzeit: "(${monat} ${year}, pro rata)",
    tooltipEinmalzahlung: "One-off payment from the collective agreement of 26 Nov 2026: €150, €300 or €450 depending on the company's net return on sales, paid in March 2027 (may be brought forward into financial year 2026). Preliminary assumption: pro rata for part-time, entitlement if employed in the payment month. Amount selectable under \"Show more options\".",
    hintEinmalzahlungStichtag: "No entitlement if you join after ${datum} (preliminary assumption).",
    breakdownSonderzahlung: "Special Payment",
    breakdownFreiwilligeZulage: "12 × Voluntary Allowance",

    // Tooltips
    tooltipBase: "Tariff monthly salary according to the ERA pay table. It applies to your company's base working time and is only adjusted pro rata by extra or reduced hours.",
    tooltipUtZulage: "Voluntary performance bonus from the employer above the tariff salary. Not included in special payment calculations.",
    tooltipHolidayPay: "Additional holiday pay, usually paid as a lump sum by the end of June. Calculated based on the tariff monthly salary. Prorated in the year of joining: 1/12 per full month of employment.",
    tooltipXmasPay: "Annual bonus paid in November. The full rate (55\u00a0%) is reached after 36 months of tenure. Graduated before: 25\u00a0% (from 6 mo.), 35\u00a0% (from 12 mo.), 45\u00a0% (from 24 mo.).",
    tooltipTZugA: "Additional tariff payment A \u2013 paid in July. Can alternatively be converted into days off (up to 8 days). Not paid out if converted.",
    tooltipTGeld: "Transformation payment \u2013 paid in July together with T-ZUG\u00a0A. Finances qualification and transformation in the metal and electrical industry.",
    tooltipTZugB: "Additional tariff payment B \u2013 fixed amount based on the reference salary of the region, independent of personal pay grade. From 2026: 26.5\u00a0% (previously 18.5\u00a0%). Paid in February.",

    // Chart
    chartTitle: "Gross Earnings by Month",
    chartTitleNetto: "Net Earnings by Month (Estimate)",
    chartViewBrutto: "Gross",
    chartViewNetto: "Net",
    chartMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    chartLabels: {
      monatsentgelt:      "Monthly Salary",
      utZulage:           "Performance Bonus",
      freiwilligeZulage:  "Voluntary Allowance",
      urlaubsgeld:        "Holiday Pay",
      tZugA:              "T-ZUG A",
      tGeld:              "T-Geld",
      tZugB:              "T-ZUG B",
      einmalzahlung:      "One-off payment",
      weihnachtsgeld:     "Christmas Bonus"
    },

    // Dynamic labels
    holidayPayPct: "(${pct}\u00a0% of monthly)",
    holidayPayPctProRata: "(${pct}\u00a0% of monthly, pro rata ${monate}/12)",
    xmasPayPct: "(${pct}\u00a0% of monthly)",
    xmasPayNone: "(not eligible)",
    xmasPayManual: "(manual)",
    utZulagePct: "(${pct}\u00a0% of monthly)",
    tZugBPct: "(${pct}\u00a0% of base salary)",

    // Hint shown when a payment isn't due yet because of the waiting period (T-ZUG A/B, T-Geld, Christmas bonus)
    hintWartefrist: "Only due after ${monate} months of tenure (cutoff date ${datum}).",

    // Hint shown when the start date falls in a different year than the selected tariff year
    hintJahrMismatchOtherYearAvailable: "The start date falls in tariff year ${eintrittJahr}, but the calculation uses ${jahr}. This can make special payments incorrectly show as 0\u00a0\u20ac.",
    hintJahrMismatchSwitchBtn: "Switch to tariff year ${eintrittJahr}",
    hintJahrMismatchNoData: "No tariff data is available yet for ${eintrittJahr}. Special payments are estimated using the ${jahr} pay tables \u2013 but cutoff dates and tenure are already calculated for ${eintrittJahr}.",


    // Regions
    regions: {
      "Baden-W\u00fcrttemberg": "Baden-W\u00fcrttemberg",
      "Bayern": "Bavaria",
      "Berlin/Brandenburg": "Berlin/Brandenburg",
      "Hamburg/Unterweser": "Hamburg/Lower Weser",
      "Hessen": "Hesse",
      "Niedersachsen": "Lower Saxony",
      "Nordrhein-Westfalen": "North Rhine-Westphalia",
      "Osnabr\u00fcck-Emsland": "Osnabr\u00fcck-Emsland",
      "Pfalz": "Palatinate",
      "Rheinland-Rheinhessen": "Rhineland-Rhenish Hesse",
      "Saarland": "Saarland",
      "Sachsen": "Saxony",
      "Sachsen-Anhalt": "Saxony-Anhalt",
      "Schleswig-Holstein/MV/NW-Niedersachsen": "Schleswig-Holstein/MV/NW-Lower Saxony",
      "Th\u00fcringen": "Thuringia"
    },

    // Steps
    steps: {
      "Grundentgelt":   "Base Salary",
      "Stufe A":        "Step A",
      "Stufe B":        "Step B",
      "Stufe C":        "Step C",
      "Hauptstufe":     "Main Step",
      "Eingangsstufe":  "Entry Step",
      "Grundstufe":     "Base Step",
      "Zusatzstufe":    "Additional Step",
      "1. Zusatzstufe": "1st Additional Step",
      "2. Zusatzstufe": "2nd Additional Step",
      "Zusatzstufe 1":  "Additional Step 1",
      "Zusatzstufe 2":  "Additional Step 2",
      "Zusatzstufe 3":  "Additional Step 3",
      "bis 12. Monat":  "up to 12 months",
      "bis 18. Monat":  "up to 18 months",
      "bis 36. Monat":  "up to 36 months",
      "nach 12. Monat": "after 12 months",
      "nach 18. Monat": "after 18 months",
      "nach 24. Monat": "after 24 months",
      "nach 36. Monat": "after 36 months"
    },

    // Step tooltips
    stepTooltips: {
      "nordmetall/Grundstufe": "Entry step for new hires. You move up to the main step after 6 months (EG 2–4), 1 year (EG 5–8) or 2 years (EG 9–11) in the pay group.",
      "sachsenanhalt/Grundstufe": "Regular base salary of the pay group without additional requirements. The additional step only applies with permanently expanded tasks or qualifications.",
      "berlin/Eingangsstufe": "Entry step until you perform the assigned task independently. You move up to the main step after 6 months (EG 2–4), 12 months (EG 5–8) or 24 months (EG 9–13).",
      "berlin/Hauptstufe": "Regular step reached after the waiting period in the entry step – 6 months (EG 2–4), 12 months (EG 5–8) or 24 months (EG 9–13).",
      "osnabrueck/Eingangsstufe": "Entry step until you perform the assigned task independently. You move up to the main step after 1 year (EG 2–4), 2 years (EG 5–8) or 3 years (EG 9–12).",
      "osnabrueck/Hauptstufe": "Regular step reached after the waiting period in the entry step – 1 year (EG 2–4), 2 years (EG 5–8) or 3 years (EG 9–12).",
      "Hauptstufe":     "Regular step reached after the waiting period in the base/entry step – 6 months (EG 2–4), 1 year (EG 5–8) or 2 years (EG 9–11). On reclassification to a higher pay group, the main step is usually paid right away.",
      "Zusatzstufe 1":  "Additional step above the main step. Progression is requirement-based (higher demands on flexibility, responsibility and cooperation) – not automatic over time.",
      "Zusatzstufe 2":  "Additional step above the main step. Progression is requirement-based (higher demands on flexibility, responsibility and cooperation) – not automatic over time.",
      "Zusatzstufe 3":  "Additional step above the main step. Progression is requirement-based (higher demands on flexibility, responsibility and cooperation) – not automatic over time.",
      "1. Zusatzstufe": "Additional step above the main step. Progression is requirement-based (higher demands on flexibility, responsibility and cooperation) – not automatic over time.",
      "2. Zusatzstufe": "Second additional step for pronounced special operational knowledge above the 1st additional step – requirement-based, not automatic over time.",
      "bayern/Stufe A": "Entry step on classification or reclassification.",
      "bayern/Stufe B": "Reached after time worked in the pay group: 6 months (EG 2–4), 12 months (EG 5–8) or 18 months (EG 9–12).",
      "bayern/Stufe C": "Only in EG 4. Paid when the assigned tasks clearly exceed the requirements of the pay group but do not yet reach the next one.",
      "niedersachsen/Stufe A": "Onboarding step until you perform the task independently – typically 6 months, in EG 5–13 typically 12 months.",
      "niedersachsen/Stufe B": "Applies once you perform the assigned task independently.",
      "niedersachsen/Stufe C": "Paid when the overall task exceeds the requirement level of the pay group but does not yet reach the next one.",
      "Zusatzstufe":    "The additional step is paid when an extra task or qualification beyond the pay group's requirements is taken on permanently – not automatically based on tenure."
    },

    // Step explanation in the info block of the region pages (per step system)
    stepInfo: {
      "nordmetall":    "New hires start in the base step and move up to the main step after 6 months (EG 2–4), one year (EG 5–8) or two years (EG 9–11). The additional steps 1–3 are not time-based: they are paid when the task places higher demands on flexibility, responsibility and cooperation, without reaching the next pay group.",
      "berlin":        "New hires start in the entry step and reach the main step after 6 months (EG 2–4), 12 months (EG 5–8) or 24 months (EG 9–13). The 1st and 2nd additional steps are requirement-based: they are paid for extra demands on flexibility, responsibility and cooperation above the main step.",
      "osnabrueck":    "New hires start in the entry step and reach the main step after one year (EG 2–4), two years (EG 5–8) or three years (EG 9–12). The additional steps 1–3 are requirement-based: they are paid for higher demands on flexibility, responsibility and cooperation without reaching the next pay group.",
      "bayern":        "Every task starts in step A (on classification or reclassification). Step B is reached after 6 months (EG 2–4), 12 months (EG 5–8) or 18 months (EG 9–12) of work in the pay group. Step C exists only in EG 4 and is paid when the tasks meet higher requirements that do not yet reach the next pay group.",
      "niedersachsen": "Step A applies during onboarding until you perform the task independently (typically 6 months, in EG 5–13 typically 12 months). Step B applies once you work independently. Step C is paid when the overall task exceeds the requirement level of the pay group but does not yet reach the next one.",
      "sachsenanhalt": "The base step is the regular base salary of the pay group. The additional step is not time-based: it is paid when an extra task or qualification beyond the pay group requirements is taken on permanently.",
      "zusatz":        "The base salary is the regular pay of the pay group. The additional step is not time-based: it is paid when an extra task or qualification beyond the pay group requirements is taken on permanently."
    },

    // Compare
    compareSave: "Save for comparison",
    compareTitle: "Comparison",
    compareDiff: "Difference",
    compareCurrent: "Current",
    compareBruttoMonthly: "Monthly<br>Gross",
    compareBruttoAnnual: "Annual<br>Gross",
    compareNettoMonthly: "Monthly<br>Net",
    compareNettoAnnual: "Annual<br>Net",
    compareReset: "Reset comparison",

    // Contact Form
    contactTitle: "Contact",
    contactIntro: "Suggestions, errors or feedback? Send me a message:",
    contactName: "Name",
    contactEmail: "Email",
    contactSubject: "Subject",
    contactSubjectFeedback: "Feedback",
    contactSubjectBug: "Report a bug",
    contactSubjectFeature: "Feature request",
    contactSubjectOther: "Other",
    contactMessage: "Message",
    contactSend: "Send message",
    contactSuccess: "Thank you for your message! It has been sent successfully.",

    // SEO Content
    seoTitle: "IG Metall Salary Calculator 2026 \u2013 Calculate Collectively Agreed Pay in the Metal & Electrical Industry",
    seoText1: "Free, open-source IG Metall salary calculator based on the 2026 pay tables, including all collectively agreed special payments: Christmas bonus, holiday pay, T-ZUG\u00a0A, transformation payment, and T-ZUG\u00a0B. It supports all 15 collective bargaining regions in the metal and electrical industry \u2013 from Baden-W\u00fcrttemberg to Thuringia \u2013 and is updated after every wage round.",
    seoText2: "The salary tables vary by federal state and pay group (EG\u00a01 to EG\u00a017). Our calculator lets you determine your personal annual gross salary in seconds \u2013 including pro-rata calculation for part-time work and an optional performance allowance.",
    seoDisclaimer: "Independent open-source project \u2013 not an official IG Metall service.",

    // FAQ
    regionNavTitle: "ERA Salary Tables by Collective Bargaining Region",
    regionNavIntro: "Select your region for the full salary table with all pay groups and special payments:",
    regionNavTeaser: "Tip: The regional pages also show the apprentice pay and explain when each pay step is reached.",
    regionNavOverviewLink: "Compare all regions →",
    rpIntro: "The ERA salary table for the <strong>${region}</strong> collective bargaining region lists all ${count} pay groups (EG) with monthly base salaries under the IG Metall collective agreement. Valid for full-time (35 hrs/week). Use the calculator for your individual salary including part-time, performance allowance and net pay.",
    rpTableHeading: "Salary Table / Tariff Table",
    rpBonusHeading: "Special Payments",
    rpCtaText: "Calculate your personal salary including part-time, performance allowance and net pay:",
    rpCtaBtn: "Open salary calculator for ${region} →",
    ttoColRegion: "Region",
    ttoSubtitle: "All 15 collective bargaining regions at a glance",
    ttoIntro: "This overview shows the IG Metall salary table for ${year} for all 15 ERA collective bargaining regions at a glance: number of pay groups and the range of monthly base salaries from the lowest to the highest pay group (effective ${datum}, full-time 35 hrs/week). For the full table with all pay groups, steps and special payments, select your region.",
    ttoTableHeading: "Salary table ${year} comparison",
    ttoChartHeading: "Base pay ranges by region",
    ttoChartCaption: "Base pay from the lowest to the highest pay group, excluding special payments. Sorted by highest value.",
    ttoColEgCount: "Pay groups",
    ttoColFrom: "Base pay from",
    ttoColTo: "Base pay up to",
    ttoCtaText: "Calculate your personal salary including all special payments and net pay:",
    ttoCtaBtn: "Open ERA salary calculator →",
    ttoBreadcrumb: "Salary Tables",
    rpAllRegions: "All Collective Bargaining Regions",
    rpSubtitle: "IG Metall Tariff Table 2025 & 2026",
    rpValidFrom: "valid from ${datum}",
    rpPrelimSuffix: "preliminary, projected",
    rpStepInfoLabel: "Steps:",
    rpBonusLabelUrlaubsgeld: "Holiday Pay",
    rpBonusLabelTZugA: "T-ZUG A",
    rpBonusLabelTGeld: "Transformation Payment",
    rpBonusLabelTZugB: "T-ZUG B (Annual Amount)",
    rpBonusLabelWeihnachtsgeld: "Christmas Bonus",
    rpBonusOfMonthly: "of monthly salary",
    rpBonusTZugANote: "or up to 8 paid days off",
    rpBonusTZugBNote: "of reference salary (EG ${eg})",
    rpBonusTenure: "from ${months} months of employment",
    rpAusbildungHeading: "Apprentice Pay",
    rpAusbildungIntro: "Monthly apprentice pay (gross) in the <strong>${region}</strong> region under the IG Metall collective agreement:",
    rpAusbildungYearCol: "Year of training",
    rpAusbildungMonthlyCol: "Monthly gross",
    rpAusbildungYear: "Year ${year}",
    rpAusbildungNote: "Forging trades receive an additional €6.14, foundry trades an additional 60%.",
    faqTitle: "Frequently Asked Questions about ERA Salary Tables",
    faqCatAll: "All",
    faqCatBasics: "Basics & Tariff",
    faqCatCalc: "Calculation",
    faqCatProject: "About this project",
    faqShowMore: "Show all %n questions",
    faqShowLess: "Show less",
    faqAusbildungQ: "How high is the apprentice pay in the metal and electrical industry?",
    faqAusbildungA: "The collectively agreed apprentice pay rises with each year of training and varies by region. In 2026 it ranges from about €1,240–1,370 in the first year and reaches up to about €1,560 in the fourth year, depending on the region. You can find the exact amounts for your region on the respective <a href=\"#entgelttabellen\">salary table pages</a>.",
    faqStufenQ: "What do the pay steps mean (e.g. base, main and additional step, or step A/B/C)?",
    faqStufenA: "Many regions divide each pay group into steps based on work experience or additional requirements. Exactly when each step is reached varies by region – we explain it directly on the regional pages, e.g. <a href=\"/entgelttabelle-bayern.html\">Bavaria</a>, <a href=\"/entgelttabelle-berlin-brandenburg.html\">Berlin/Brandenburg</a>, <a href=\"/entgelttabelle-hamburg.html\">Hamburg/Unterweser</a>, <a href=\"/entgelttabelle-osnabrueck-emsland.html\">Osnabrück-Emsland</a> or <a href=\"/entgelttabelle-niedersachsen.html\">Lower Saxony</a>. An overview of all regions is available at the <a href=\"#entgelttabellen\">ERA salary tables</a>.",
    faq1Q: "What is the ERA pay system in the metal and electrical industry?",
    faq1A: "The ERA (Entgeltrahmenabkommen) is the pay framework agreement for Germany's metal and electrical industry. It regulates the classification into pay groups (EG\u00a01\u201317, depending on the region) and is negotiated between employer associations and IG Metall. The ERA salary tables set the monthly base pay for each pay group and region.",
    faq2Q: "How up to date are the salary tables in this calculator?",
    faq2A: "The calculator contains the official ERA salary tables for 2025 and 2026 (effective 01.04.2026) for all 15 bargaining regions. For 2027 and 2028 there are preliminary values projected from the collective agreement of 26 Nov 2026. Values are updated promptly after each wage round.",
    faqTariftabelleQ: "What is the IG Metall pay table (Tariftabelle) 2026?",
    faqTariftabelleA: "\"Tariftabelle\" and \"ERA-Entgelttabelle\" (salary table) mean the same thing: the table of collectively agreed monthly pay in the metal and electrical industry, broken down by pay group (EG 1 to EG 17). It varies by federal state and bargaining region. You can find the full values for your region above in the calculator or on the individual <a href=\"#entgelttabellen\">salary table sub-pages</a>.",
    faq2027Q: "What does the 2026 collective agreement mean for 2027 and 2028?",
    faq2027A: "On 26 November 2026, IG Metall and the employers in Baden-W\u00fcrttemberg and North Rhine-Westphalia reached a pilot agreement. On the recommendation of the IG Metall executive board, the other bargaining regions are adopting it: by 7 December 2026, Bavaria, the Mittelgruppe (Hesse, Palatinate, Rhineland-Rhenish Hesse, Saarland), Thuringia, Lower Saxony, the coastal region (Hamburg/Unterweser, Schleswig-Holstein/MV/NW Lower Saxony), Osnabr\u00fcck-Emsland, Saxony, Berlin/Brandenburg and Saxony-Anhalt had adopted it. The calculator applies the agreement in all 15 bargaining regions.<br><br><strong>Key points:</strong> ERA salaries rise by 2.0% on 1 May 2027 and by a further 2.3% on 1 April 2028. In March 2027 there is a one-off payment whose amount depends on the company's net return on sales: at least \u20ac150, \u20ac300 at a return of 2.3 to 4.6%, \u20ac450 above 4.6%. It may also be brought forward into financial year 2026. Apprentices and dual students also receive a one-off payment. The agreement runs for 25 months until 30 November 2028. New is also the collective agreement on investment and employment (TV Invest): companies that commit in a perspective agreement to investing in German sites and to secure jobs, and refrain from active job cuts, may temporarily use employee contributions of up to 8% of annual pay; all collectively agreed components can be used for this. If the promised investments are not made, the contributions are refunded.<br><br><strong>How the calculator handles it (preliminary):</strong> The 2027 and 2028 tariff years are marked as \"preliminary\". Salary tables and reference salary are projected from the 2026 values (+2.0% and +2.3%, rounded as in the previous tables); the same percentages are assumed for apprentice pay, in Bavaria the fixed amounts agreed there (+\u20ac30 from May 2027, +\u20ac35 from April 2028). Holiday pay, Christmas bonus, T-ZUG A, T-ZUG B and T-Geld remain unchanged, as the agreement does not change them. As in every tariff year, the calculator simplifies by applying the increased values to the whole year, even though the 2027 increase only applies from May. You can select the one-off payment in the 2027 tariff year (default: \u20ac150). Contributions under TV Invest \u2013 unpaid extra hours or reduced T-ZUG A/B \u2013 can be entered under \u201cMore options\u201d \u2192 \u201cCompany future agreement\u201d. The values will be replaced as soon as the official salary tables are published.",
    faq2026Q: "What changes with the 2026 tariff year?",
    faq2026A: "As of 1 April 2026, the ERA base salaries rise by 3.1% in all 15 bargaining regions. In addition, T-ZUG B is increased significantly – from 18.5% to 26.5% of the reference salary. The other special payments remain unchanged: holiday pay (69%, 72% in NRW), Christmas bonus (25–55%), T-ZUG A (27.5%) and transformation payment (18.4%).<br><br>The payout timing also changes: T-ZUG B is now paid in February (previously July) – swapped with the transformation payment (T-Geld), which is now paid in July. A possible \"differentiation\" (reduction or deferral in economically struggling companies) no longer applies to T-ZUG B but to T-Geld – so T-ZUG B is preserved as a social component. Just select the 2026 tariff year in the calculator to see the new values.",
    faq3Q: "Which special payments are included in the annual gross salary?",
    faq3A: "The calculated annual gross includes: holiday pay (69\u00a0% of one monthly salary, 72\u00a0% in NRW), Christmas bonus (25\u201355\u00a0% depending on tenure), T-ZUG\u00a0A (27.5\u00a0%), transformation payment (18.4\u00a0%), and T-ZUG\u00a0B (fixed amount based on the reference salary). All special payments except T-ZUG\u00a0B are calculated on the monthly salary including performance allowance.",
    faq5Q: "Is this an official IG Metall service?",
    faq5A: "No. This calculator is an independent, free, and ad-free open-source project. It is based on the publicly available ERA salary tables but is not an official service of IG Metall or any employer association. All information without guarantee.",
    faq6Q: "How accurate is the net salary estimate?",
    faq6A: "The net estimate is an approximation based on progressive income tax rates and current social security contributions (including contribution assessment ceilings). It does not replace an individual tax calculation \u2013 for binding values we recommend the official wage tax calculator of the German Federal Ministry of Finance.",
    faq7Q: "Which federal states and collective bargaining regions does the calculator cover?",
    faq7A: "The calculator covers all 15 ERA collective bargaining regions: Baden-W\u00fcrttemberg, Bayern, Berlin/Brandenburg, Hamburg/Unterweser, Hessen, Niedersachsen, Nordrhein-Westfalen, Osnabr\u00fcck-Emsland, Pfalz, Rheinland-Rheinhessen, Saarland, Sachsen, Sachsen-Anhalt, Schleswig-Holstein/MV/NW-Niedersachsen and Th\u00fcringen.",
    faq8Q: "How can I support this project?",
    faq8A: "This calculator is free, ad-free, and maintained in spare time. If you find it useful, a small donation via PayPal is very much appreciated \u2013 it helps keep the service running long-term.",
    faq9Q: "What is the difference between T-ZUG A and T-ZUG B?",
    faq9A: "T-ZUG A equals 27.5 % of one monthly salary and can be taken either as a cash payment or as up to 8 paid days off. T-ZUG B is a fixed annual amount based on the reference salary of the respective region – the base salary of the reference pay group (usually EG 5, in Baden-Württemberg EG 7, in Osnabrück-Emsland EG 4, in NRW EG 8). It is therefore independent of your personal pay group. Both payments are made once a year.",
    faqAnspruchQ: "Do I receive the special payments as a new joiner?",
    faqAnspruchA: "Entitlement to T-ZUG A, T-ZUG B and the transformation payment (T-Geld) only arises after six months of uninterrupted company tenure. What matters is the respective payout month: T-ZUG A is paid in July (reference date 31 July, so start date no later than 31 January). For T-Geld and T-ZUG B the payout months are swapped from 2026: T-Geld is paid in July (reference date 31 July), T-ZUG B in February (reference date end of February – start date no later than the end of August of the previous year); until 2025 it was the other way round. Holiday pay works differently: it is tied to the vacation entitlement and is prorated in the year of joining (1/12 per full month of employment). If you start on 1 September, for example, you are entitled to 4/12 of the holiday pay. This share is not paid in June (that lump-sum date has already passed) but with the vacation days you actually take – e.g. in November/December – or at the beginning of the following year; if you join after 1 July, the claim formally only arises six months after joining but is not forfeited. Tip: enter your start date in the calculator and everything is taken into account automatically. If the field is left empty, the calculator assumes you have already been with the company for more than six months.",
    faq10Q: "How do I calculate my ERA salary for part-time work?",
    faq10A: "The part-time salary is calculated as: base salary \u00d7 (actual weekly hours \u00f7 your company's base working time). Working 28 hours a week against a 35-hour full-time week therefore gives you 80 % of the full-time value. All special payments such as holiday pay, Christmas bonus and T-ZUG are calculated proportionally based on this adjusted monthly salary. Simply enter your weekly hours in the calculator \u2013 everything is adjusted automatically. In the eastern collective regions full-time is 38 hours instead of 35; there an additional \u201ccompany's base working time\u201d field appears, which the part-time ratio refers to.",
    faq11Q: "What is the performance allowance and how does it affect special payments?",
    faq11A: "The performance allowance (Leistungszulage) is an individual percentage surcharge on the collectively agreed base pay (0\u201330 %), granted by the employer. It increases not only the monthly gross salary but also affects holiday pay, Christmas bonus, T-ZUG A and transformation payment, as these are calculated as a percentage of the monthly salary. The only exception: T-ZUG B is based on the reference salary and is independent of the personal performance allowance.",

    // Trust badges
    ariaTrust: "Calculator benefits",
    trustOfficialTitle: "Official Data",
    trustOfficialText: "Based on the official IG Metall collective agreements 2025/2026 – updated regularly.",
    trustPrivacyTitle: "100% Privacy",
    trustPrivacyText: "No storage, no tracking – all calculations run directly in your browser.",
    trustOpenSourceTitle: "Open Source",
    trustOpenSourceText: "Source code freely available on GitHub (MIT license) – transparent and verifiable.",
    trustOpenSourceCta: "View on GitHub →",
    trustAdFreeTitle: "Ad-free",
    trustAdFreeText: "Independent private project – free and without advertising.",
    trustAdFreeCta: "Support with a donation →",

    // Footer
    footerSource: "Source: IG Metall ERA salary tables",
    footerDisclaimer: "This is not an official IG Metall service. All information without guarantee.",
    footerFeedback: "Suggestions, errors or feedback? <a href=\"mailto:info@era-rechner.de\">info@era-rechner.de</a>",
    footerDonate: "This project is ad-free and open-source. Support it with a donation via <a href=\"https://paypal.me/erarechner\" target=\"_blank\" rel=\"noopener noreferrer\">PayPal</a>.",
    footerHome: "ERA Pay Calculator",
    footerContact: "Contact",
    footerImprint: "Legal Notice",
    footerPrivacy: "Privacy Policy",
    footerGithub: "Source Code on GitHub",
    backToCalculator: "\u2190 Back to Calculator",
    sourceNote: "Source: <a href=\"https://www.igmetall.de/tarif\" target=\"_blank\" rel=\"noopener noreferrer\">ERA collective agreement for the metal and electrical industry (IG Metall)</a> &middot; Last reviewed: <time datetime=\"2026-12\">December 2026</time>",

    // Glossar
    glossarTitle: "ERA Glossary",
    glossarSubtitle: "Terms of the Metal and Electrical Industry explained",
    glossarHeading: "ERA Terms from A to Z",
    glossarIntro: "The ERA pay system has its own terminology. Here you will find all key terms explained concisely \u2013 with a direct link to the <a href=\"/\">ERA Pay Calculator</a>.",
    glossarCtaText: "Calculate your personal ERA salary now:",
    glossarCtaBtn: "Go to ERA Pay Calculator",
    gQ_betriebsz: "Length of Service (Tenure)",
    gA_betriebsz: "The duration of uninterrupted employment with the company. It mainly determines the Christmas bonus rate: up to one year 25\u00a0%, from one year 35\u00a0%, from three years 45\u00a0%, and from five years 55\u00a0% of one monthly salary. The relevant reference date is <strong>31 December of the respective tariff year</strong> \u2013 what counts is the completed tenure by year-end, not the payment date in November. Beyond the Christmas bonus rate, tenure also determines basic entitlement to T-ZUG A, T-ZUG B and the transformation payment (T-Geld): these are only granted after six months of uninterrupted company tenure. What matters here is the respective payout month (T-ZUG A in July; T-Geld and T-ZUG B in July or February depending on the year), not 31 December. Holiday pay, by contrast, follows the one-twelfth rule: in the year of joining there is a pro-rata entitlement of 1/12 per full month of employment. In the <a href=\"/\">ERA Pay Calculator</a>, tenure is automatically calculated from the entered start date.",
    gQ_eckentgelt: "Reference Salary (Eckentgelt)",
    gA_eckentgelt: "The base salary of the reference pay group in the respective collective bargaining region – usually EG 5, in Baden-Württemberg EG 7, in Osnabrück-Emsland EG 4 and in NRW EG 8. The reference salary is a central benchmark in the ERA system: T-ZUG B is based on it – regardless of the employee's personal pay group. It is increased with every wage round alongside all other salary table values.",
    gQ_einmalzahlung: "One-off payment (Einmalzahlung)",
    gA_einmalzahlung: "A single amount paid in addition to the table-effective increases; it does not permanently raise the salary table. Under the collective agreement of 26 Nov 2026, there is a one-off payment of \u20ac150, \u20ac300 or \u20ac450 in March 2027 \u2013 depending on the company's net return on sales (below 2.3%, 2.3\u20134.6%, above 4.6%). It may also be brought forward into financial year 2026; apprentices and dual students also receive a one-off payment. In the <a href=\"/\">ERA calculator</a> you can select the amount in the 2027 tariff year; for part-time it is preliminarily calculated pro rata.",
    gQ_eg: "Pay Group (EG)",
    gA_eg: "The classification of a job into the ERA pay scheme based on job requirements (knowledge, thinking, autonomy). Depending on the region, there are EG\u00a01 to EG\u00a012 (Bavaria) or EG\u00a01 to EG\u00a017 (e.g. Baden-W\u00fcrttemberg). The pay group determines the collectively agreed base salary. Classification is done through job evaluation, not by job title.",
    gQ_era: "ERA \u2013 Pay Framework Agreement",
    gA_era: "ERA stands for Entgeltrahmenabkommen (Pay Framework Agreement) and is the collective agreement governing the pay system for employees in Germany's metal and electrical industry. Introduced between 2004 and 2009, it replaced the previously separate pay agreements for blue-collar and white-collar workers, unifying both in a single system with common pay groups and special payments. The contracting parties are <a href=\"https://www.igmetall.de\" target=\"_blank\" rel=\"noopener noreferrer\">IG Metall</a> and the employer associations.",
    gQ_grundentgelt: "Base Salary (Grundentgelt)",
    gA_grundentgelt: "The monthly gross salary specified in the ERA salary table for a given pay group and step. It is the starting value for all further calculations: performance allowance, holiday pay, Christmas bonus, T-ZUG\u00a0A and transformation payment are all calculated on this basis (plus performance allowance). Exception: T-ZUG\u00a0B is based on the reference salary, not the personal base salary.",
    gQ_jahresbrutto: "Annual Gross Salary",
    gA_jahresbrutto: "The total of all gross remuneration in a year. In the ERA system it consists of: 12\u00a0\u00d7 monthly salary (base + performance allowance) + holiday pay (69\u00a0%) + Christmas bonus (25\u201355\u00a0%) + T-ZUG\u00a0A (27.5\u00a0%) + transformation payment (18.4\u00a0%) + T-ZUG\u00a0B (fixed amount). The <a href=\"/\">ERA Pay Calculator</a> calculates the annual gross automatically including all collectively agreed special payments.",
    gQ_leistung: "Performance Allowance (Leistungszulage)",
    gA_leistung: "An individual percentage surcharge on the collectively agreed base salary, granted by the employer for above-standard performance. Tariff-wise, 0\u201330\u00a0% is possible. It increases not only the monthly gross but also affects holiday pay, Christmas bonus, T-ZUG\u00a0A and transformation payment, as these are calculated as a percentage of the monthly salary. T-ZUG\u00a0B, however, is based on the reference salary and is independent of the personal performance allowance.",
    gQ_stufe: "Step (A\u2013E)",
    gA_stufe: "Within a pay group, many collective bargaining regions have experience steps A to E (not in all regions). Classification depends on company and professional experience. Step A is the entry level, Step E the highest. Progression from step to step typically happens automatically after a defined number of years in the respective pay group.",
    gQ_tarifabschluss: "2026 Collective Agreement (Tarifabschluss)",
    gA_tarifabschluss: "The result of the 2026 metal wage round, reached on 26 Nov 2026 as a pilot agreement in Baden-W\u00fcrttemberg and North Rhine-Westphalia. By 7 Dec 2026, all other bargaining regions had adopted it, most recently Berlin/Brandenburg and Saxony-Anhalt. The ERA calculator applies it in all bargaining regions. Content: +2.0% from 1 May 2027, +2.3% from 1 April 2028, a one-off payment of \u20ac150\u2013450 in March 2027 and a new collective agreement on investment and employment (investment commitments and no active job cuts in return for temporary employee contributions of up to 8% of annual pay, refunded if the investments are not made). Term: 25 months until 30 Nov 2028. In the <a href=\"/\">ERA calculator</a>, 2027 and 2028 are projected as preliminary until the official salary tables are published.",
    gQ_tarifgebiet: "Collective Bargaining Region",
    gA_tarifgebiet: "The regional scope of an ERA collective agreement. There are 15 ERA collective bargaining regions in Germany: Baden-W\u00fcrttemberg, Bavaria, Berlin/Brandenburg, Hamburg/Lower Weser, Hesse, Lower Saxony, North Rhine-Westphalia, Osnabr\u00fcck-Emsland, Palatinate, Rhineland-Rhenish Hesse, Saarland, Saxony, Saxony-Anhalt, Schleswig-Holstein/MV/NW-Lower Saxony and Thuringia. Each region negotiates independently and has its own salary tables \u2013 so base salaries may differ between regions.",
    gQ_teilzeit: "Part-Time in ERA",
    gA_teilzeit: "For part-time work, salary is calculated proportionally: base salary × (actual weekly hours ÷ contractual full-time hours). At 35 full-time hours and 28 hours per week this equals 80 % of the full-time value. All percentage-based special payments (holiday pay, Christmas bonus, T-ZUG A, transformation payment) are based on this adjusted monthly salary. In the <a href=\"/\">ERA Pay Calculator</a>, simply enter the weekly hours – everything is converted automatically. In the eastern collective regions, contractual full-time is 38 hours instead of 35.",
    gQ_transformation: "Transformation Payment (T-Geld)",
    gA_transformation: "An annual special payment of 18.4\u00a0% of one monthly salary, effective from 2024. Agreed in the 2021 wage round, it supports employees during the industry's structural change (digitalisation, electromobility). It is calculated in the same way as holiday pay and Christmas bonus, based on the monthly salary including performance allowance. From 2026, T-Geld is paid in July (previously February, swapped with T-ZUG B) and can be \"differentiated\" – i.e. reduced or deferred – by economically struggling companies (when the net return on sales falls below 2.3%); it took over this role from T-ZUG B. Entitlement only arises after six months of uninterrupted company tenure, measured as at the payout month: from 2026 at the 31 July reference date (start date no later than 31 January), until 2025 at the end-of-February reference date. In the calculator this is only applied if a start date is entered.",
    gQ_tzugA: "T-ZUG A \u2013 Additional Tariff Payment A",
    gA_tzugA: "An annual special payment of 27.5\u00a0% of one monthly salary. The employee can choose: either the cash payment or up to 8 paid days off \u2013 but only under certain conditions (e.g. caring for relatives, childcare for children under 8, or shift work). T-ZUG\u00a0A is calculated based on the monthly salary including performance allowance. Entitlement only arises after six months of uninterrupted company tenure as at the July payout (reference date 31 July, start date no later than 31 January). In the calculator, the option can be set under \"More options\"; the six-month rule only applies if a start date is entered.",
    gQ_tzugB: "T-ZUG B \u2013 Additional Tariff Payment B",
    gA_tzugB: "A fixed annual amount based on the reference salary of the respective collective bargaining region. T-ZUG\u00a0B is the same for all employees in a region \u2013 regardless of their personal pay group or performance allowance. From 2026, T-ZUG B rises from 18.5% to 26.5% of the reference salary and is paid in February (previously July, swapped with the transformation payment). At company level, the \"differentiation\" since then applies to the transformation payment rather than to T-ZUG B – so T-ZUG B is preserved as a social component. Entitlement only arises after six months of uninterrupted company tenure, measured as at the payout month: from 2026 at the end-of-February reference date (start date no later than the end of August of the previous year), until 2025 at the 31 July reference date. In the calculator this is only applied if a start date is entered. For part-time employees, T-ZUG\u00a0B is granted proportionally.",
    gQ_urlaubsgeld: "Holiday Pay (Urlaubsgeld)",
    gA_urlaubsgeld: "An annual special payment of 69\u00a0% of one monthly salary (72\u00a0% in NRW). It is calculated based on the monthly salary including performance allowance. Under the collective agreement, holiday pay is a 50 % supplement on the holiday remuneration <strong>per vacation day</strong> – with 30 vacation days this adds up to the roughly 69 %. It is therefore tied to the vacation entitlement and has no qualifying reference date: in the year of joining, the <strong>one-twelfth rule</strong> applies (1/12 per full month of employment, e.g. starting 1 September → 4/12). If you join after 1 July, the pro-rata claim formally only arises six months after joining (i.e. in the following year) but is not forfeited. Holiday pay is paid out with the holiday remuneration before the vacation starts – if you join on 1 September, for example, and take your pro-rata vacation days in November/December, you receive it then; otherwise at the beginning of the following year. For the workforce as a whole it is often paid as a lump sum by works agreement, no later than 30 June. In the <a href=\"/\">ERA calculator</a> the one-twelfth rule is applied automatically once a start date is entered.",
    gQ_weihnacht: "Christmas Bonus (Weihnachtsgeld)",
    gA_weihnacht: "An annual special payment whose amount depends on length of service: 25\u00a0% (up to 1 year), 35\u00a0% (1\u20133 years), 45\u00a0% (3\u20135 years) or 55\u00a0% (5+ years) of one monthly salary. Some regions have different rates. The relevant reference date for the tier classification is <strong>31 December of the tariff year</strong>: for example, someone starting on 15 November has not yet completed 12 months by 31 December and therefore receives the entry rate of 25\u00a0%. Usually paid in November. In the calculator, the rate is automatically determined from the entered start date.",
  }
};

// ---------------------------------------------------------------------------
// Region-specific intro paragraphs (keyed by REGION_KEY)
// ---------------------------------------------------------------------------
const REGION_INTROS = {
  de: {
    "Baden-Württemberg": "Baden-Württemberg gilt als traditionelles Pilottarifgebiet der Metall- und Elektroindustrie: Abschlüsse hier dienen häufig als Vorlage für andere Regionen. Mit 17 Entgeltgruppen und einem einheitlichen Grundentgelt je EG hat das Tarifgebiet die größte Entgeltgruppenspanne aller ERA-Regionen.",
    "Bayern": "Bayern ist das einzige ERA-Tarifgebiet mit lediglich 12 Entgeltgruppen (EG 1–12). Eine weitere Besonderheit: Die Entgelttabelle unterscheidet innerhalb der Gruppen Erfahrungsstufen (Stufe A–C), was ein feineres Stufensystem als in den meisten anderen Regionen ergibt.",
    "Berlin/Brandenburg": "Berlin/Brandenburg ist ein gemeinsames Tarifgebiet für die Bundeshauptstadt und das Land Brandenburg. Die Region vereint urbane Hochtechnologieunternehmen mit traditionellen Fertigungsbetrieben im Umland.",
    "Hamburg/Unterweser": "Das Tarifgebiet Hamburg/Unterweser erstreckt sich über Hamburg und die Küstenregion an der Unterweser (Bremerhaven und Umgebung). Luft- und Raumfahrt (Airbus), Schiffbau und maritimer Maschinenbau prägen die M+E-Industrie dieser Region.",
    "Hessen": "Das Tarifgebiet Hessen umfasst eine der wirtschaftsstärksten Regionen Deutschlands mit Schwerpunkt im Rhein-Main-Gebiet. Elektroindustrie, Automatisierungstechnik und internationale Konzerne der Fertigungsindustrie sind hier prominent vertreten.",
    "Niedersachsen": "Niedersachsen ist eine der bedeutendsten Automobilregionen Deutschlands – Volkswagen in Wolfsburg und Continental in Hannover gehören zu den größten Arbeitgebern. Das Tarifgebiet schließt das Flächenland Niedersachsen ein, ausgenommen die eigenständigen Gebiete Osnabrück-Emsland und Hamburg/Unterweser.",
    "Nordrhein-Westfalen": "Nordrhein-Westfalen ist nach Beschäftigtenzahl das größte ERA-Tarifgebiet Deutschlands. Eine tarifliche Besonderheit: Das Urlaubsgeld beträgt in NRW 72 % eines Monatsentgelts – drei Prozentpunkte mehr als in allen anderen ERA-Tarifgebieten.",
    "Osnabrück-Emsland": "Osnabrück-Emsland ist ein eigenständiges Tarifgebiet im Nordwesten Niedersachsens. Mit dem höchsten Eckentgelt (EG 5) aller 15 ERA-Tarifgebiete zählt es zu den tariflich bestbezahlten Regionen der deutschen M+E-Industrie.",
    "Pfalz": "Das Tarifgebiet Pfalz umfasst die Pfalz in Rheinland-Pfalz im Südwesten Deutschlands. Chemie-, Pharma- und Maschinenbauunternehmen im Raum Ludwigshafen und Kaiserslautern gehören zu den typischen Arbeitgebern.",
    "Rheinland-Rheinhessen": "Rheinland-Rheinhessen umfasst Teile von Rheinland-Pfalz mit Schwerpunkten im Raum Koblenz und Mainz. Maschinenbau, Elektrotechnik und Fahrzeugzulieferung prägen die Industriestruktur dieser Region.",
    "Saarland": "Das Saarland ist das kleinste westdeutsche Flächenland mit eigenem M+E-Tarifvertrag. Die Region blickt auf eine starke Industrietradition zurück, insbesondere in der Automobil- und Stahlindustrie.",
    "Sachsen": "Sachsen hat sich nach der deutschen Wiedervereinigung zu einem wichtigen Automobilstandort entwickelt, mit Werken von BMW und Porsche in Leipzig sowie Volkswagen in Zwickau. Das Tarifgebiet gilt als wirtschaftsstärkstes der ostdeutschen ERA-Regionen.",
    "Sachsen-Anhalt": "Sachsen-Anhalt ist ein ostdeutsches ERA-Tarifgebiet mit wachsender Industriebasis. Chemie-, Energie- und Maschinenbauunternehmen prägen die M+E-Industrie, besonders im Raum Halle und Magdeburg.",
    "Schleswig-Holstein/MV/NW-Niedersachsen": "Dieses Tarifgebiet ist geografisch das ausgedehnteste und vereint Betriebe aus Schleswig-Holstein, Mecklenburg-Vorpommern und dem nordwestlichen Niedersachsen. Windenergieanlagenbau, Schiffstechnik und Lebensmitteltechnik sind typische Branchen.",
    "Thüringen": "Thüringen blickt auf eine traditionsreiche Industriegeschichte zurück, insbesondere in der Optik und Feinmechanik (Carl Zeiss, Schott in Jena), im Fahrzeugbau und im Maschinenbau. Das Tarifgebiet zählt zu den ostdeutschen ERA-Regionen."
  },
  en: {
    "Baden-Württemberg": "Baden-Württemberg is traditionally the pilot bargaining region for the M+E industry: settlements here frequently serve as a template for other regions. With 17 pay groups and a single base salary per group, this region has the widest pay group range of all ERA regions.",
    "Bayern": "Bavaria is the only ERA bargaining region with just 12 pay groups (EG 1–12). A further distinction: the salary table differentiates experience steps (Step A–C) within groups, creating a more granular step system than in most other regions.",
    "Berlin/Brandenburg": "Berlin/Brandenburg is a joint bargaining region covering the federal capital and the state of Brandenburg. The region combines urban high-tech companies with traditional manufacturing businesses in the surrounding area.",
    "Hamburg/Unterweser": "The Hamburg/Unterweser bargaining region covers Hamburg and the Lower Weser coastal area around Bremerhaven. Aerospace (Airbus), shipbuilding, and maritime engineering are the defining industries of the local M+E sector.",
    "Hessen": "The Hessen bargaining region covers one of Germany’s economically strongest areas, centred on the Rhine-Main metropolitan region. Electrical engineering, automation technology, and international manufacturing corporations are strongly represented here.",
    "Niedersachsen": "Lower Saxony is one of Germany’s most important automotive regions – Volkswagen in Wolfsburg and Continental in Hanover rank among the largest employers. The bargaining region covers the state of Lower Saxony, excluding the independent Osnabrück-Emsland and Hamburg/Unterweser areas.",
    "Nordrhein-Westfalen": "North Rhine-Westphalia is Germany’s largest ERA bargaining region by headcount. One regional distinction: holiday pay in NRW amounts to 72 % of one monthly salary – three percentage points higher than in all other ERA regions.",
    "Osnabrück-Emsland": "Osnabrück-Emsland is an independent bargaining region in north-western Lower Saxony. With the highest reference salary (Eckentgelt, EG 5) of all 15 ERA regions, it is among the best-paid collective bargaining areas in the German M+E industry.",
    "Pfalz": "The Pfalz bargaining region covers the Palatinate area in south-western Rhineland-Palatinate. Chemical, pharmaceutical, and mechanical engineering companies around Ludwigshafen and Kaiserslautern are typical employers.",
    "Rheinland-Rheinhessen": "Rheinland-Rheinhessen covers parts of Rhineland-Palatinate, centred on Koblenz and Mainz. Mechanical engineering, electrical technology, and automotive supply characterise the industrial structure of this region.",
    "Saarland": "Saarland is the smallest western German state with its own M+E collective agreement. The region has a strong industrial heritage, particularly in automotive and steel production.",
    "Sachsen": "Saxony has developed into a major automotive centre since German reunification, with plants from BMW and Porsche in Leipzig and Volkswagen in Zwickau. The bargaining region is considered the economically strongest of the eastern German ERA regions.",
    "Sachsen-Anhalt": "Saxony-Anhalt is an eastern German ERA bargaining region with a growing industrial base. Chemical, energy, and mechanical engineering companies shape the M+E sector, particularly around Halle and Magdeburg.",
    "Schleswig-Holstein/MV/NW-Niedersachsen": "This is geographically the most extensive ERA bargaining region, covering companies in Schleswig-Holstein, Mecklenburg-Vorpommern, and north-western Lower Saxony. Wind turbine manufacturing, marine engineering, and food processing technology are typical industries.",
    "Thüringen": "Thuringia has a long-established industrial history, particularly in optics and precision engineering (Carl Zeiss, Schott in Jena), vehicle manufacturing, and mechanical engineering. The bargaining region is one of the eastern German ERA regions."
  }
};

function tRegionIntro(regionKey) {
  return REGION_INTROS[currentLang]?.[regionKey] ?? REGION_INTROS.de[regionKey] ?? "";
}

// ---------------------------------------------------------------------------
// i18n engine
// ---------------------------------------------------------------------------

let currentLang = localStorage.getItem("era-lang") || "de";

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.de[key] ?? key;
}

// Gültigkeitsdatum eines Tarifjahres für Texte ("ab 01.05.2027"). Standard ist der 01.04.;
// abweichende Termine stehen als "gueltigAb" (JJJJ-MM-TT) im Jahr in data.js.
function fmtIsoDatum(iso) {
  const [y, m, d] = iso.split("-");
  return currentLang === "en" ? `${m}/${d}/${y}` : `${d}.${m}.${y}`;
}

function gueltigAbDatum(year) {
  return fmtIsoDatum((typeof ERA_DATA !== "undefined" && ERA_DATA[year] && ERA_DATA[year].gueltigAb) || `${year}-04-01`);
}

function tReplace(key, replacements) {
  let str = t(key);
  for (const [k, v] of Object.entries(replacements)) {
    str = str.replaceAll("${" + k + "}", v);
  }
  return str;
}

function tRegion(key) {
  return TRANSLATIONS[currentLang].regions[key] ?? key;
}

function tStep(key) {
  return TRANSLATIONS[currentLang].steps[key] ?? key;
}

function tStepTooltip(key, system) {
  const tt = TRANSLATIONS[currentLang].stepTooltips ?? {};
  if (system && tt[system + "/" + key] !== undefined) return tt[system + "/" + key];
  return tt[key] ?? "";
}

function tStepInfo(system) {
  return TRANSLATIONS[currentLang].stepInfo?.[system] ?? "";
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("era-lang", lang);
  document.documentElement.lang = lang;
  applyTranslations();
}

const _translationCallbacks = [];

function onTranslationsApplied(callback) {
  _translationCallbacks.push(callback);
}

function applyTranslations() {
  // Page title nur auf der Rechner-Startseite dynamisch setzen (mit Tarifjahr).
  // Auf Unterseiten (Regionen, Glossar) bleibt der statische, seitenspezifische
  // <title> erhalten – sonst würden alle Seiten denselben Homepage-Titel tragen (SEO).
  const elJahrSel = document.getElementById("jahr");
  if (elJahrSel) {
    document.title = t("pageTitle").replace("{year}", elJahrSel.value || new Date().getFullYear());
  }

  // All elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  // All elements with data-i18n-html attribute (for content with HTML entities)
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    el.innerHTML = t(key);
  });

  // aria-labels
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    el.setAttribute("aria-label", t(key));
  });

  // Update language switcher active state
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  // Notify registered callbacks
  for (const cb of _translationCallbacks) cb();
}
