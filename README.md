# SOPA SPORT

## Instalimi
1. **Supabase → SQL Editor:** hap një query të re (bosh), ngjit TË GJITHË `sopa_sport_patch3.sql`, kliko Run.
   `faza1` dhe `pjesa2` ekzekutohen vetëm te një databazë e re, para patch3.
2. **GitHub:** pasi SQL të ketë sukses, zëvendëso `index.html`, `admin.html`, `app.html`.
3. **Admin → Konfigurimi:** shkruaj numrin personal për WhatsApp/Viber (+383…). Pa numër, butonat fshihen.
4. **Admin → Kalendari:** regjistro rezervimet ekzistuese manuale.

## Kufizime
- WhatsApp/Viber: butonat hapin bisedë me llogari personale. Kyçja në website me këto llogari dhe dërgimi automatik nuk mbështeten.
- Email-et e stafit vetëm ruhen te `email_outbox`; për dërgim duhet një Edge Function me ofrues email-i.
- Rezervimet e krijuara para patch3 e ruajnë çmimin e vjetër (ndryshohet me butonin "Ndrysho").

## Testi pas instalimit
1. Rezervo një termin: duhet 35€.
2. Provo të njëjtin termin me llogari tjetër: duhet të jetë "Zënë".
3. Rezervo "Çdo javë, 4 javë": totali 140€.
4. Admin: regjistro në grup, ndrysho dhe anulo një rezervim.
