
# Práctica #4 - Consumo de una API

## Descripción

En esta práctica se utiliza la API del Proyecto 2 de la tienda de ropa para mostrar las prendas registradas en MongoDB mediante una página web.

Se utiliza la función fetch() de JavaScript para obtener los datos de la API y mostrarlos en una tabla de forma automática.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Flask
- MongoDB
- Postman

## Archivos

- index.html: contiene la estructura de la página.
- estilos.css: contiene el diseño de la página y la tabla.
- script.js: realiza la consulta a la API y muestra los datos.

## Endpoint utilizado

GET http://127.0.0.1:5000/api/v1/prendas

## Datos que se muestran

- ID de la prenda.
- ID de la marca.
- Nombre de la prenda.
- Precio.
- Stock.

## Pasos para ejecutar la práctica

1. Ejecutar la API del Proyecto 2 con python run.py.
2. Verificar el endpoint de prendas en Postman.
3. Abrir la carpeta Practica_4 en Visual Studio Code.
4. Ejecutar index.html utilizando Live Server en el puerto 5500.
5. Ingresar el token de la API.
6. Verificar que las prendas aparezcan en la tabla.

## Configuración de CORS

Para permitir la comunicación entre la página web y la API fue necesario utilizar Flask-CORS.

Instalación:

    python -m pip install flask-cors

En el archivo app/__init__.py de la API se agregaron las siguientes importaciones:

    from flask import request
    from flask_cors import CORS

Después de crear la aplicación Flask se agregó:

    CORS(app, resources={
        r"/api/v1/prendas": {
            "origins": "http://127.0.0.1:5500",
            "allow_headers": ["Authorization"],
            "methods": ["GET", "OPTIONS"]
        }
    })

También se reemplazó app.before_request(requerir_token) por:

    @app.before_request
    def verificar_token():
        if request.method == "OPTIONS" and request.path == "/api/v1/prendas":
            return "", 204

        return requerir_token()

Estos cambios permiten la comunicación con el navegador sin eliminar la autenticación de las consultas GET.

## Resultado

Se logró mostrar correctamente la información de las 12 prendas registradas en la base de datos, utilizando una tabla con un diseño sencillo y moderno.

## Autor

Rafael Gómez Calderón
