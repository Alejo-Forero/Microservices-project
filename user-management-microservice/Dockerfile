FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENV PORT=8082
ENV EUREKA_SERVER=http://eureka-server:8761/eureka
ENV DATABASE_URL=postgresql://postgres:postgres@postgres:5432/customerdb

EXPOSE 8082

CMD ["python", "app.py"]