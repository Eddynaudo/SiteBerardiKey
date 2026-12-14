# Berardi Key — sito PWA + Area Admin

Sito di Berardi Key (centro chiavi e ferramenta a Chiavari dal 1954).

- `index.html` — sito pubblico (installabile), modulo richieste, banner "molto impegnati"
- `admin/` — Area Admin installabile: richieste in tempo reale, agenda, stato del sito, notifiche push, Face ID / impronta
- `sw.js` — service worker (cache + notifiche)
- Backend: Supabase progetto "Siti" (tabelle `bk_*`, funzione `bk-api`, cron `bk-ogni-minuto`)

Accesso Admin: dal simbolo della chiave in fondo a sinistra del sito, oppure `/admin/`.
