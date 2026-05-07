# 🚀 Arquitectura Cloud Serverless: Image Processor API

Este proyecto implementa una arquitectura Serverless en AWS utilizando **Terraform** como Infraestructura como Código (IaC). La API permite subir imágenes, almacenarlas de forma segura y procesarlas asíncronamente mediante una arquitectura orientada a eventos para aplicarles un recorte circular.

**Autor:** Willian Polo
**Universidad:** Universidad Privada Antenor Orrego (UPAO)

---

## 🛠️ Tecnologías y Servicios AWS Utilizados
* **Infraestructura como Código:** Terraform
* **Cómputo:** AWS Lambda (Node.js 20.x), API Gateway (HTTP API v2)
* **Almacenamiento:** Amazon S3
* **Mensajería asíncrona:** Amazon SQS (Main Queue & Dead-Letter Queue)
* **Red y Seguridad:** VPC Privada, NAT Gateways, VPC Endpoints (S3 y SQS), IAM Least-Privilege
* **Observabilidad:** Amazon CloudWatch (Logs y Alarmas)

---

## 🌐 Endpoint Público de la API

La API está expuesta a través de AWS API Gateway.

- **URL Base:** `https://a47xbhof6i.execute-api.us-east-1.amazonaws.com`
- **Ruta de subida:** `/upload`
- **Método:** `POST`
- **Formato esperado:** `multipart/form-data` con la clave `file`

---

## 🧪 Instrucciones para probar la API

Puedes probar el procesamiento de imágenes utilizando Postman o directamente desde la terminal con `curl`.

### Opción 1: Usando Postman
1. Crea una nueva petición `POST`.
2. Introduce la URL: `https://a47xbhof6i.execute-api.us-east-1.amazonaws.com/upload`
3. Ve a la pestaña **Body** y selecciona **form-data**.
4. En la columna **Key**, escribe la palabra `file` y cambia el tipo de texto a **File** (Archivo).
5. En la columna **Value**, selecciona una imagen (`.jpg` o `.png`) de tu computadora.
6. Haz clic en **Send**. Recibirás un mensaje de éxito (`200 OK`) con la ruta del archivo.

### Opción 2: Usando cURL (Terminal)
Ejecuta el siguiente comando reemplazando la ruta por la ubicación de tu imagen local:

```bash
curl -X POST -F "file=@ruta/a/tu/imagen.jpg" [https://a47xbhof6i.execute-api.us-east-1.amazonaws.com/upload](https://a47xbhof6i.execute-api.us-east-1.amazonaws.com/upload)