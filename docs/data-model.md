## Model de date inițial :

![Diagrama ERD](data-model1.png)

## Model de date actualizat :

![Diagrama ERD Noua](data-model2.png)

## Endpoint-uri API (`/api/`)

| Metodă | Endpoint | Autentificare | Descriere |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health/` | Nu | Verifică dacă serverul backend Django funcționează și răspunde corect. |
| `POST` | `/api/auth/register/` | Nu | Înregistrează un utilizator nou cu parola criptată, inițializează profilul și returnează token-ul de sesiune. |
| `POST` | `/api/auth/login/` | Nu | Validează credențialele (email și parolă) și returnează token-ul semnat criptografic alături de datele profilului. |
| `POST` | `/api/auth/onboarding/` | Da (`Bearer`) | Salvează preferințele din chestionar (motivație, ritm zilnic, mementouri) și configurează obiceiurile inițiale ale utilizatorului. |
| `GET` | `/api/dashboard/` | Da (`Bearer`) | Încarcă datele complete pentru Dashboard: profilul utilizatorului (monede, streak), obiceiurile active, catalogul și sfaturile de sănătate. |
| `POST` | `/api/habits/add/` | Da (`Bearer`) | Adaugă un nou obicei din catalog (sau reactivează unul șters anterior) în rutina zilnică a utilizatorului. |
| `PATCH` | `/api/habits/<id>/toggle/` | Da (`Bearer`) | Schimbă starea de completare a unui obicei pentru ziua curentă și actualizează automat monedele virtuale și streak-ul. |
| `DELETE` | `/api/habits/<id>/remove/` | Da (`Bearer`) | Elimină un obicei din lista zilnică activă a utilizatorului (dezactivare logică în baza de date). |
