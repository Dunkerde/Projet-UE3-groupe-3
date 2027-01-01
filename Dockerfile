FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt && pip uninstall -y pip

COPY . .
RUN mkdir -p instance

EXPOSE 5000

CMD ["flask", "--app", "App", "run", "--host=0.0.0.0", "--port=5000"]
