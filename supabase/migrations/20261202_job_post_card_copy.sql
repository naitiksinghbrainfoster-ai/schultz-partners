update public.job_posts as job
set
  title = content.title,
  description = content.description
from (
  values
    (
      'leiter-personalmanagement',
      'Leiter / Leiterin Personalmanagement (m/w/d)',
      'Wir suchen eine Personalleitung für den Landesverband Westfalen-Lippe des Deutschen Jugendherbergswerkes mit insgesamt 500 Mitarbeitenden in Hagen und den Jugendherbergen. Diese interessante strategische wie operative Rolle bietet viel Gestaltungs- und Entscheidungsspielraum in einem modernen Leitungsteam.'
    ),
    (
      'senior-java-entwickler',
      'Senior Java Entwickler (m/w/d)',
      'Senior Java Entwickler für erfolgreiche Softwarefirma in Achim gesucht. Gesundes Unternehmen, sehr gute Teamatmosphäre und ein interessantes Jobangebot in Hybrid-Arbeit! Bewerben Sie sich jetzt!'
    ),
    (
      'teamleitung-kundenbetreuung-gewerbewesen-software',
      'Teamleitung Kundenbetreuung Gewerbewesen Software (m/w/d)',
      'Interessante Leitungsaufgabe als Teamleitung Kundenbetreuung im Bereich Software im Großraum Bremen! Langfristiges Arbeiten in einem dynamischen und sicheren Umfeld.'
    ),
    (
      'bauingenieur-neumuenster',
      'Bauingenieur (m/w/d) am Standort Neumünster',
      'Eine interessante Aufgabe als Bauingenieur, in einem motivierten und erfahrenen Team, das Wert auf Kollegialität und Work-Life Balance legt erwartet Sie!'
    ),
    (
      'bauzeichner-neumuenster',
      'Bauzeichner am Standort Neumünster (m/w/d)',
      'Kommen Sie in das Team der Jennrich Ingenieurgesellschaft in Neumünster. Interessante Projekte, Kollegialität und eine interessante Vergütung warten auf Sie!'
    ),
    (
      'wirtschaftspruefer-partnerschaft',
      'Wirtschaftsprüfer (m/w/d) mit Aussicht auf Partnerschaft',
      'Eine renommierte Wirtschaftsprüfungs- und Steuerberatungsgesellschaft im Großraum Bremen sucht zum nächstmöglichen Zeitpunkt eine/n erfahrene/n Wirtschaftsprüfer/in mit der Aussicht auf Partnerschaft.'
    ),
    (
      'vertriebsinnendienst',
      'Mitarbeiter/in Vertriebsinnendienst (m/w/d) Vollzeit oder Teilzeit',
      'Interessante Position als Mitarbeiter/in im Vertriebsinnendienst bei einem lokalen Champion in Bremen zu besetzen. Gutes Arbeitsklima, interessante Vergütungsbestandteile und ein tolles Team warten!'
    ),
    (
      'regionalleiter',
      'Regionalleiter /Regional Manager (m/w/d)',
      'Wir suchen für die Verkaufsregion Nürnberg / Würzburg / Franken eine führungs- und vertriebsstarke, ergebnisorientierte und begeisternde Persönlichkeit.'
    )
) as content(slug, title, description)
where job.slug = content.slug;
