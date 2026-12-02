# Coworking Booking API

Backend systemu rezerwacji miejsc w coworkingu (biurka, sale, budki). FastAPI + PostgreSQL.

## Uruchomienie
```bash
docker compose up --build
# w osobnym terminalu, dane testowe:
docker compose exec api python -m app.scripts.seed
```
Dokumentacja API: http://localhost:8000/docs

## Przyklad (tryb dev)
```bash
curl -X POST localhost:8000/reservations \
  -H "X-Dev-User: ania@firma.pl" -H "Content-Type: application/json" \
  -d '{"resource_id":1,"start_at":"2026-12-01T08:00:00+01:00","end_at":"2026-12-01T16:00:00+01:00"}'
```
Powtorzenie zapytania z nakladajacym sie terminem zwroci `409 Conflict`.

## Supabase
Ustaw `DATABASE_URL` na connection string (`postgresql+asyncpg://...`), `POOLER_MODE=true`
przy poolerze i uruchom `alembic upgrade head`. Migracje wylacznie przez Alembic.
