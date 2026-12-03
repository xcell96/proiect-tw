# Documentație testare

Scopul testării este verificarea funcționării corecte a obiectelor Django utilizate în cadrul aplicației.

Tehnologii utilizate:
- Django TestCase – pentru organizarea și executarea testelor unitare;
- Django ORM – pentru crearea și manipularea obiectelor din baza de date;
- Django REST Framework – pentru testarea serializerului;
- unittest assertions – pentru verificarea rezultatelor obținute.

## 1. Acoperirea testelor:
Modele:
| Obiect | Testat |
|---|---|
| `User` | ✅ |
| `Habit` | ✅ |
| `Friendship` | ❌ |
| `Item` | ❌ |
| `UserInventory` | ❌ |

Serializers:
| Obiect | Testat |
|---|---|
| `HabitSerializer` | ✅ |

API endpoints:
| Endpoint | Testat |
|---|---|
| `health/` | ❌ |
| `auth/register/` | ❌ |
| `auth/login/` | ❌ |
| `auth/onboarding/` | ❌ |
| `dashboard/` | ❌ |
| `habits/add/` | ❌ |
| `habits/<int:pk>/toggle/` | ❌ |
| `habits/<int:pk>/remove/` | ❌ |

## 2. Testarea modelelor

### 2.1 User

Modelul `User` gestionează informațiile utilizatorilor aplicației, inclusiv datele de identificare, monedele virtuale, progresul zilnic și preferințele configurate în cadrul procesului de onboarding.

#### 2.1.1 Date de probă

Pentru testarea creării unui utilizator au fost utilizate următoarele date:

| Câmp | Valoare |
|---|---|
| name | John Doe |
| email | john@example.com |
| password | hashed_password |
| virtual_coins | 100 |
| current_streak | 5 |
| primary_motivation | energy |
| daily_target | 3 |
| reminders_enabled | True |

Pentru verificarea valorilor implicite a fost utilizat un al doilea utilizator, cu numele `Jane Doe` și adresa de e-mail `jane@example.com`, fără specificarea celorlalte câmpuri.

#### 2.1.2 Scenarii de testare

| ID | Scenariu | Rezultat așteptat |
|---|---|---|
| USR-01 | Crearea unui utilizator cu toate câmpurile completate | Utilizatorul este creat, iar valorile câmpurilor corespund datelor furnizate. |
| USR-02 | Crearea unui utilizator fără specificarea câmpurilor opționale | Câmpurile primesc valorile implicite definite în model. |
| USR-03 | Crearea a doi utilizatori cu aceeași adresă de e-mail | Baza de date respinge a doua înregistrare printr-o eroare `IntegrityError`. |
| USR-04 | Conversia unui utilizator în reprezentare textuală | Metoda `__str__()` returnează formatul `Nume (email)`. |
| USR-05 | Verificarea lungimii maxime a câmpului `name` | Câmpul are definită o lungime maximă de 100 de caractere. |
| USR-06 | Verificarea lungimii maxime a câmpului `email` | Câmpul are definită o lungime maximă de 254 de caractere. |

### 2.2 Habit

Modelul `Habit` gestionează obiceiurile asociate utilizatorilor. Acesta include informații despre denumire, categorie, beneficii, recompense și starea de completare.

#### 2.2.1 Date de probă

Pentru testare a fost creat un utilizator cu următoarele date:
- Nume: John Doe
- E-mail: john@example.com

A fost creat ulterior un obicei asociat acestuia:

| Câmp | Valoare |
|---|---|
| title | Beau un pahar mare cu apă imediat după ce mă trezesc |
| benefit | Rehidratează corpul după somn și îți pornește vitalitatea |
| icon | 💧 |
| coins | 10 |

Celelalte câmpuri nu au fost specificate explicit, pentru a putea verifica valorile implicite definite în model.

#### 2.2.2 Scenarii de testare

| ID | Scenariu | Rezultat așteptat |
|---|---|---|
| HAB-01 | Crearea unui obicei asociat unui utilizator | Obiceiul este creat și asociat utilizatorului corespunzător. |
| HAB-02 | Verificarea valorilor implicite | Câmpurile `is_active`, `completed_at`, `motivation_id` și `category` primesc valorile implicite definite. |
| HAB-03 | Verificarea proprietății `completed` fără dată de completare | Proprietatea returnează `False` atunci când `completed_at` este `None`. |
| HAB-04 | Verificarea proprietății `completed` pentru o completare din ziua curentă | Proprietatea returnează `True` dacă data completării coincide cu data curentă. |
| HAB-05 | Verificarea proprietății `completed` pentru o completare din ziua precedentă | Proprietatea returnează `False` dacă obiceiul a fost completat în ziua precedentă. |
| HAB-06 | Conversia obiceiului în reprezentare textuală | Metoda `__str__()` returnează denumirea obiceiului și numele utilizatorului. |
| HAB-07 | Ștergerea utilizatorului asociat unui obicei | Obiceiul este șters automat din baza de date datorită relației `on_delete=models.CASCADE`. |

## 3. Testarea serializatoarelor

### 3.1 HabitSerializer

Serializerul `HabitSerializer` este responsabil pentru transformarea obiectelor `Habit` în reprezentări JSON utilizate de API.

Testele urmăresc verificarea mapării câmpurilor, a valorilor serializate și a comportamentului câmpurilor declarate read-only.

#### 3.1.1 Date de probă

Pentru testare a fost creat un utilizator cu numele `John Doe`, căruia i-a fost asociat următorul obicei:

| Câmp | Valoare |
|---|---|
| title | Îmi notez cele mai importante 3 lucruri de făcut azi |
| motivation_id | focus |
| category | Focus și ordine |
| benefit | Îți clarifică direcția și evită sentimentul că ai prea multe pe cap |
| icon | 📝 |
| coins | 15 |

#### 3.1.2 Scenarii de testare

| ID | Scenariu | Rezultat așteptat |
|---|---|---|
| SER-01 | Serializarea unui obiect `Habit` | Câmpurile sunt convertite corect în reprezentarea utilizată de API. |
| SER-02 | Verificarea câmpului `motivationId` | Valoarea este preluată din câmpul `motivation_id` al modelului. |
| SER-03 | Verificarea câmpului `completed` | Serializerul returnează rezultatul calculat de proprietatea `completed` a modelului. |
| SER-04 | Transmiterea unor valori pentru câmpurile read-only | Valorile furnizate pentru `motivationId` și `completed` sunt ignorate la validare. |
| SER-05 | Verificarea câmpurilor modificabile | Câmpul `title` este acceptat și inclus în datele validate. |

## 4. Testarea endpointurilor API
### 4.1 health/
### 4.2 auth/
### 4.3 dashboard/
### 4.4 habits/

## 99. Limitări identificate și aspecte care pot fi îmbunătățite

În cadrul testelor actuale au fost identificate câteva aspecte care pot fi abordate în etapele ulterioare de dezvoltare:

- **Validarea lungimilor câmpurilor:** testele pentru `User` verifică metadatele câmpurilor, nu comportamentul validării efective pentru valori care depășesc limitele definite.
- **Validarea datelor numerice:** nu sunt testate valori negative pentru `virtual_coins`, `current_streak` sau `coins`.
- **Fusuri orare:** verificarea proprietății `completed` nu acoperă comportamentul în cazul utilizatorilor aflați în fusuri orare diferite.
- **Serializer:** testele verifică serializarea și câmpurile read-only, dar nu acoperă toate scenariile de validare și deserializare.
- **Autentificare și autorizare:** testele prezentate nu verifică accesul utilizatorilor la propriile obiceiuri sau restricționarea accesului la obiceiurile altor utilizatori.

Aceste aspecte pot constitui baza unor teste suplimentare, în special pentru endpoint-urile API și regulile de business ale aplicației.