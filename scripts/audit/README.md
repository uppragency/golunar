# Analiza completă pentru lead-urile de audit

Folosită de sarcina programată zilnică. Flux:

1. `python3 scripts/audit/collect.py <url> /tmp/audit/<slug>`: capturi (mobil 393 px, desktop 1440 px, pagină de produs) și `date.json` (SEO, platformă, ecrane până la primul preț, contrast).
2. Verifică vizual capturile (Read), adnotează cu PIL (dreptunghiuri și etichete roșii #E5484D), ca în `exemplu-raport.html`.
3. Scrie raportul HTML după structura din `exemplu-raport.html` (copertă, rezumat cu 4 cifre, primul ecran, structură, identitate vizuală, produs sau servicii, încredere și Google, plan de acțiune, ofertă LUNAR). Doar observații verificate pe site; simulările marcate ca simulări.
4. `python3 scripts/audit/pdf.py raport.html Analiza-<slug>.pdf`.
5. Imaginile pentru email și PDF-ul se publică în `public/a/<slug>/` (neindexat prin robots), commit și push pe main, apoi se verifică că URL-urile răspund 200.
6. Emailul după `exemplu-email.html`, cu imagini găzduite pe golunar.ro și PDF-ul atașat prin URL.
