# PasCuPas

## Descriere și problema abordată

PasCuPas este o aplicație web care își propune să reducă sedentarismul prin formarea unor obiceiuri zilnice de mișcare, adaptate nevoilor și obiectivelor fiecărui utilizator. Aplicația folosește mecanisme de gamificare, precum serii consecutive de zile active (daily streak), bare de progres și monede virtuale, pentru a încuraja consecvența. De asemenea, oferă posibilitatea de a adăuga prieteni, de a urmări progresul acestora și de a-i încuraja prin notificări de tip nudge.

Utilizatori vizați: persoanele care petrec mult timp stând jos, în special elevi, studenți și angajați care lucrează la birou și care doresc să devină mai active fizic.

## Obiective
1. **Personalizarea activității:** fiecare utilizator nou va putea completa un chestionar inițial, în urma căruia va primi un set de obiceiuri zilnice adaptate preferințelor și nivelului său de activitate.
2. **Monitorizarea progresului:** utilizatorii vor putea marca realizarea obiceiurilor, iar aplicația va actualiza automat progresul zilnic și seria de zile consecutive.
3. **Motivarea utilizatorilor:** aplicația va recompensa îndeplinirea obiceiurilor prin monede virtuale, care vor putea fi utilizate pentru achiziționarea de streak freeze-uri sau alte bunuri virtuale.
4. **Sprijin social:** utilizatorii vor putea adăuga prieteni, consulta progresul pe care aceștia au ales să îl partajeze și să le trimită încurajări.
5. **Accesibilitate multiplatformă:** funcționalitățile de bază vor putea fi utilizate atât pe dispozitive mobile, cât și pe calculatoare, prin intermediul unui browser web.

## Utilizatorii vizați
Persoanele care petrec mult timp stând jos, în special elevi, studenți și angajați care lucrează la birou și care doresc să devină mai active fizic.

## Membrii echipei & responsabilități

| **Membru**            | **Responsabilități** |
|-----------------------|----------------------|
| Deliu Marius          | DevOps, testing      |
| Popa Alexandru-Fabian | Software development |
| Văran Lidia           | Design grafic, UX    |

## Tech stack

**Frontend:** React + TypeScript (Vite)

**Backend:** Django + Django REST Framework

**Persistența datelor:** MariaDB / MySQL

## Funcționalități propuse

| **ID** | **Funcționalitate propusă**                                    | **Prioritate** | **Progres** |
| ------ | -------------------------------------------------------------- | -------------- | ----------- |
| F01    | Chestionar inițial de evaluare                                 | Obligatorie    | 0%          |
| F02    | Personalizarea obiceiurilor zilnice                            | Obligatorie    | 0%          |
| F03    | Monitorizarea obiceiurilor zilnice                             | Obligatorie    | 0%          |
| F04    | Sistem de progres zilnic și serii consecutive (*daily streak*) | Obligatorie    | 0%          |
| F05    | Sistem de recompense cu monede virtuale                        | Obligatorie    | 0%          |
| F06    | Magazin virtual de *streak freeze-uri*                         | Opțională      | 0%          |
| F07    | Sistem de prietenii și gestionarea relațiilor sociale          | Opțională      | 0%          |
| F08    | Vizualizarea progresului prietenilor                           | Opțională      | 0%          |
| F09    | Sistem de încurajări și notificări (*nudges*)                  | Opțională      | 0%          |

## Funcționalități implementate

**Înregistrare utilizator (Register)** - Crearea unui cont nou cu nume, prenume, email și parolă criptată , salvat direct în baza de date MariaDB.

**Autentificare cu token semnat (Login)** - Validarea credențialelor în backend și generarea unui token semnat criptografic (django.core.signing) trimis în header-ul Authorization: Bearer pentru identificarea sesiunii.

**Chestionar inițial de evaluare** - Flux interactiv în 3 pași prin care utilizatorul își alege motivația principală, ritmul zilnic (2, 3 sau 5 obiceiuri) și selectează exact numărul corespunzător de obiceiuri din categoria aleasă, cu validare la trimitere.

**Catalog structurat de obiceiuri** - Bază statică de 40 de obiceiuri împărțite pe 5 categorii de motivație, fiecare cu beneficiu și recompensă în monede.

**Dashboard personalizat** - Afișarea profilului utilizatorului, a seriei de zile consecutive (daily streak), a monedelor virtuale acumulate și a unui inel de progres calculat dinamic în funcție de obiceiurile bifate în ziua curentă.

**Monitorizarea și completarea obiceiurilor** - Marcarea obiceiurilor ca realizate pentru ziua curentă, cu actualizarea automată a monedelor virtuale și incrementarea streak-ului la finalizarea tuturor obiceiurilor active.

**Gestionarea listei de obiceiuri** - Adăugarea de obiceiuri noi din categoria principală sau din alte categorii și eliminarea celor existente (cu fereastră de confirmare și dezactivare logică în baza de date).

**Sfaturi de sănătate interactive** - Card dedicat în Dashboard care afișează sfaturi practice pentru reducerea sedentarismului, cu posibilitatea de a parcurge sfaturi noi la click.

## Wireframes 

https://www.figma.com/design/TX7TXm2yOg1DZLA5SHSTxU/Untitled?node-id=0-1&t=O8DmoxKHpfC43t9d-1

## Project structure

```text
proiect-tw/
├── .gitignore
├── README.md
├── backend/
│   ├── .venv/
│   ├── .env
│   ├── ghid_configurare_db.md
│   ├── manage.py
│   ├── seed.py
│   ├── config/
│   ├── apps/
│   │   └── core/
│   └── requirements.txt
└── frontend/
    ├── package.json
    ├── src/
    ├── public/
    └── vite.config.ts
```

The `.venv/`, `.env`, and `node_modules/` directories/files are created locally and are not committed to Git.

### Prerequisites

Install the following tools:

- Python 3 and pip
- Node.js and npm
- Git
- MariaDB Server (or MySQL Server) — see [`backend/ghid_configurare_db.md`](backend/ghid_configurare_db.md) for installation and setup instructions

Verify your installation:

```bash
python --version
python -m pip --version
node --version
npm --version
git --version
```

### 1. Get the project

Open a terminal in the project directory.

If cloning the repository for the first time:

```bash
git clone [https://github.com/xcell96/proiect-tw](https://github.com/xcell96/proiect-tw)
cd proiect-tw
```

### 2. Backend (Django)

From the project root, navigate to `backend/` and create a virtual environment:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

- **Windows (PowerShell / CMD):**
  ```powershell
  .venv\Scripts\activate
  ```
- **Linux / macOS:**
  ```bash
  source .venv/bin/activate
  ```

Install the required Python packages:

```bash
python -m pip install -r requirements.txt
```

The virtual environment isolates this project's Python packages from other projects.

#### Configure and prepare the database

1. Install MariaDB/MySQL, create the local database, and configure your `.env` credentials by following the step-by-step guide in [`backend/ghid_configurare_db.md`](backend/ghid_configurare_db.md).
2. Generate and apply the database migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

3. Populate the database with the demo account (`lidia@gmail.com` / `123456`) and starter habits:

```bash
python seed.py
```

#### Start the backend

```bash
python manage.py runserver
```

The backend is available at:

- Django: http://127.0.0.1:8000/

Keep this terminal open. Press `Ctrl+C` to stop the server.

### 3. Frontend (React)

Open a second terminal in the project root. Leave Django running.

```bash
cd frontend
npm install
npm run dev
```

*(Note: `npm install` automatically installs all required packages from `package.json`, including `lucide-react`.)*

Open the URL printed by Vite: http://localhost:5173/

Keep this terminal open as well. Press `Ctrl+C` to stop the frontend server.

### 4. Run the project day to day

After the initial setup, ensure your MariaDB/MySQL service is running and use two terminals.

#### Terminal 1 — Django

```bash
cd backend
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # Linux / macOS
python manage.py runserver
```

#### Terminal 2 — React

```bash
cd frontend
npm run dev
```

Visit http://localhost:5173/ in your browser.

Whenever you open a new terminal for Django, activate the virtual environment again.

### 5. Frontend and backend communication

React runs on port `5173`, while Django runs on port `8000`. Since these are different origins, Django's CORS configuration must allow the frontend's development origin.

For local development, configure Django to allow:

```text
http://localhost:5173
```

The frontend communicates with the Django API at:

```text
[http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/)
```

If you change the ports or API URL, update the frontend requests and Django's relevant settings.

CORS is not authentication or authorization. Production deployments require their own carefully configured origins and security settings.

### Troubleshooting

#### Python or pip is not found

Check whether Python 3 is installed. On some Linux systems, use `python3` instead of `python`.

#### Django reports a missing package

Make sure you are in `backend/` and activate the virtual environment:

```bash
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # Linux / macOS
python -m pip install -r requirements.txt
```

#### Database connection error (`Access denied` or `Unknown database`)

Verify that the MariaDB/MySQL service is started, the database exists, and the credentials in `backend/.env` match your local server setup. See [`backend/ghid_configurare_db.md`](backend/ghid_configurare_db.md) for details.

#### npm is not found or Vite reports a missing package (e.g. `lucide-react`)

Make sure Node.js and npm are installed, then run `npm install` inside `frontend/`.

#### The frontend cannot reach Django

Confirm that both servers are running and check http://127.0.0.1:8000/ in your browser.

If the backend responds but the browser reports a CORS error, check `CORS_ALLOWED_ORIGINS` in Django's settings.

#### A port is already in use

Stop the process using that port or select another port. Update the frontend API URL and CORS settings if necessary.

#### Database changes are not appearing

After changing a model, run:

```bash
python manage.py makemigrations
python manage.py migrate
```

### Security notes

- Never commit `.env` files, passwords, API keys, or other secrets.
- Do not use Django's development server in production.
- Before deployment, configure `DEBUG = False`, `ALLOWED_HOSTS`, HTTPS, trusted origins, static files, and production secrets.
- Choose and configure a production database deliberately.