# InternConnect — 2-Minute Demo Script

Run: `npm install`, then `npm run dev`. Start with a clean slate
(footer → **Reset demo** if needed). Best at 1280px, then show 360px.

## 1. Problem (15s)
Young people struggle to find internships. Job boards are endless
scrolling with no signal about where a student can actually win.

## 2. Solution (15s)
InternConnect stamps every internship with an honest 0–100 match score
computed from the student's real profile — skills, interests, experience,
location. Landing → **Find my match**.

## 3. Create profile (30s)
On `/start`: name, university, 2027. Pick skills — **Java, Python, SQL,
Git** (click chips, no typing). Interests → **Backend**. Modes →
**Onsite**, locations → **Pune**. Experience → **Beginner**. Save →
lands on Discover, already personalized.

## 4. Personalized matches (15s)
**Backend Intern (Java) at ChargeGrid** sits on top with stamp **80**.
Point out: ordering changed because of the profile, not editorial choice.

## 5. Match explanation (20s)
Open it. Right rail: **Skill 60%, Interest 100%, Experience 100%,
Location 100%** with weights (50/25/15/10). No black box — every point
is accounted for.

## 6. Save (10s)
**Save for later** → toast, bookmark fills. Mention: survives refresh.

## 7. Apply (10s)
**Apply now** → button flips to **Applied** + **View application**.
Click Apply again nowhere — duplicates are impossible by construction.

## 8. Track application (20s)
**Applications**: the entry sits under Applied with date, stipend and
match stamp. Change status → **Interview**. Note the accessible select
and the two-step withdraw (no `confirm()` popups anywhere in the app).

## 9. Skill gap (20s)
**Dashboard**: greeting, **100% readiness**, stats (1 total, 1 interview),
top matches, and gaps — **REST APIs, PostgreSQL**, each "required by N
of your top 5". Click **Learn** → added to the learning list, persisted.

## 10. Value prop (10s)
Refresh the page: everything persists via localStorage. InternConnect
turns "spray and pray" into *apply where you can win, and see exactly
what to learn next*.

## Reset and repeat
Footer → **Reset demo** clears profile, applications and saved items.
Discover still browses with neutral 50 stamps and a create-profile CTA.
