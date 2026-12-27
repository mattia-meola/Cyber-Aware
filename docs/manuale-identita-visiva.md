# Manuale di identità visiva — CyberAware

Versione 1.0 · 27 dicembre 2026

## Principi

CyberAware utilizza un'identità sobria e contemporanea. Il sistema visivo deve comunicare chiarezza, affidabilità, accessibilità e coerenza, lasciando a ogni divisione un accento cromatico riconoscibile.

## Marchio

- Il simbolo combina uno scudo e un occhio.
- Il marchio principale è composto dal simbolo e dal logotipo CyberAware.
- Utilizzare il file vettoriale `client/public/cyberaware.svg` per la favicon e il componente `client/src/components/brand-mark.tsx` nell'interfaccia.
- Non deformare, ruotare, ricostruire o applicare ombre al simbolo.
- Mantenere spazio libero attorno al marchio almeno pari a metà della sua larghezza.

## Palette principale

| Token | Colore | Utilizzo |
|---|---|---|
| Blu notte | `#10243A` | Fondi istituzionali, footer, titoli su superfici chiare |
| Turchese | `#38D6C0` | Accenti, CTA primarie su blu notte, dettagli del marchio |
| Bianco | `#FFFFFF` | Superfici e testo su fondi scuri |
| Slate 50 | `#F8FAFC` | Fondi secondari |
| Slate 600 | `#475569` | Testo secondario |
| Slate 900 | `#0F172A` | Testo principale |

### Accenti delle divisioni

- MOSAIC: `#007D78`
- CIVIS: `#2563EB`
- CyberAware Academy: `#7C3AED`
- CyberAware Kids: `#B45309`

Gli accenti identificano le divisioni e non sostituiscono la palette istituzionale.

## Tipografia

- Famiglia principale: Inter, con fallback sans-serif.
- Titoli: peso 600–700, gerarchia chiara e righe non eccessivamente lunghe.
- Testo corrente: peso 400–500, interlinea confortevole.
- Etichette: dimensione contenuta, contrasto sufficiente e uso moderato del maiuscolo.

## Componenti

- Superfici: preferire bianco o slate 50.
- Bordi: sottili e neutri (`slate-200`).
- Raggi: coerenti, prevalentemente `rounded-xl` o `rounded-2xl`.
- Ombre: leggere e riservate a schede o livelli sovrapposti.
- Pulsanti: testo esplicito, area cliccabile ampia e stato focus visibile.
- Icone: utilizzare la libreria Lucide già presente nel progetto, con dimensioni coerenti.

## Layout e responsive

- Usare contenitori centrati e larghezze massime coerenti.
- Su desktop preferire griglie da due a quattro colonne secondo la densità del contenuto.
- Su smartphone impilare le schede in una colonna e mantenere padding laterale adeguato.
- Evitare testi, pulsanti o navigazione che richiedano scorrimento orizzontale.

## Stati dei progetti

Ogni divisione deve indicare uno stato comprensibile e veritiero:
- **Piattaforma esistente**: esistenza dichiarata, senza implicare che ogni funzione sia disponibile sul sito.
- **Progetto in fase di proposta**: perimetro ancora da definire.
- **In sviluppo**: contenuti o servizi non ancora pubblicati.

Le schermate, i corsi, gli esempi e i flussi non ancora implementati devono essere etichettati come demo o contenuti simulati.

## Accessibilità

- Non usare il solo colore per comunicare uno stato.
- Garantire focus da tastiera chiaramente visibile.
- Associare etichette ai controlli e testi alternativi alle immagini informative.
- Verificare contrasto, dimensioni dei target e ordine dei titoli.
- Le animazioni devono essere discrete e rispettare le preferenze di movimento ridotto.

## Manutenzione

Quando si introduce un nuovo componente o una nuova pagina, applicare questi criteri e verificare la resa a larghezze mobile, tablet e desktop. Aggiornare questo documento quando cambiano marchio, palette o regole condivise.
