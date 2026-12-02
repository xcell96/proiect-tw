# Ghid de configurare locală — PasCuPas

Acest ghid descrie pașii necesari în **HeidiSQL** și în **terminal** pentru a rula proiectul local după clonarea repository-ului de pe GitHub și instalarea serverului **MariaDB** (cu utilizatorul `root`, parola `pascupas123` și portul `3307`).
Pentru instalarea MariaDB Community Server: https://mariadb.org/download/.

---

## 1. Configurarea bazei de date în HeidiSQL

1. Deschide **HeidiSQL** și completează datele de conectare:
   * **Hostname / IP:** `127.0.0.1`
   * **User:** `root`
   * **Password:** `pascupas123`
   * **Port:** `3307`
2. Apasă **Save**, apoi **Open**.
3. Creează baza de date:
   * Dă clic dreapta pe numele conexiunii în panoul din stânga > **Create new** > **Database**.
   * **Name:** `pascupas_db`
   * **Collation:** `utf8mb4_unicode_ci`
   * Apasă **OK**.
   * *(Alternativ, poți rula în tab-ul **Query** apăsând `F9`:)*
     ```sql
     CREATE DATABASE pascupas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
     ```

---

## 2. Terminal 1 — Configurare și pornire Backend (`backend`)

Deschide un terminal în folderul rădăcină al proiectului și rulează comenzile de mai jos:

```bash
cd backend
python -m venv venv
```

### Activarea mediului virtual (`venv`)

* **Windows (PowerShell):**
  ```powershell
  .\venv\Scripts\Activate.ps1
  ```
* **macOS / Linux:**
  ```bash
  source venv/bin/activate
  ```

### Instalarea pachetelor, migrarea și pornirea serverului

```bash
pip install -r requirements.txt
python manage.py migrate
python seed.py
python manage.py runserver
```

> Serverul Django va rula la adresa `http://127.0.0.1:8000`.

---

## 3. Terminal 2 — Configurare și pornire Frontend (`frontend`)

Deschide un al doilea terminal în folderul rădăcină al proiectului și rulează:

```bash
cd frontend
npm install
npm run dev
```

---

## 4. Verificare finală

1. Deschide în browser **`http://localhost:5173`**.
2. Aplicația se va încărca cu datele inițiale din MariaDB.
3. Orice modificare efectuată în interfață (bifare, adăugare sau ștergere obicei) va fi vizibilă imediat în **HeidiSQL** în tabelele `core_user` și `core_habit` după apăsarea tastei **`F5`**.