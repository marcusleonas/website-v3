docker run -d \
  --name marcusleonasharvey_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=marcusleonasharvey \
  -p 5432:5432 \
  -v pg_data:/var/lib/postgresql/data \
  postgres:16
