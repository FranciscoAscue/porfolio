---
title: "Instalar MySQL y phpMyAdmin en Linux"
description: "Guía práctica para instalar MySQL, asegurar el usuario root y dejar phpMyAdmin funcionando en un entorno Linux local."
date: "2024-10-18"
readTime: "9 min read"
image: "/assets/images/posts/post2.jpg"
---

# Instalar MySQL y phpMyAdmin en Linux

Este tipo de apunte nace de una necesidad bien concreta: dejar una base MySQL funcionando rápido, asegurar el acceso del usuario root y tener phpMyAdmin disponible para revisar tablas, usuarios y metadatos sin perder tiempo.

## Instalación inicial

Lo primero es actualizar el sistema e instalar MySQL.

```bash
sudo apt update && sudo apt upgrade

sudo apt install mysql-server
sudo mysql_secure_installation
```

Después de eso conviene entrar al motor y revisar cómo está configurado el usuario root.

```bash
sudo mysql
```

```sql
SELECT user, authentication_string, plugin, host
FROM mysql.user;
```

En muchos casos el problema está en que `root` queda usando `auth_socket`, lo que impide iniciar sesión con contraseña desde phpMyAdmin.

## Cambiar autenticación del usuario root

Si queremos usar contraseña, el cambio más práctico es definir el plugin correspondiente y luego refrescar privilegios.

```sql
ALTER USER 'root'@'localhost'
IDENTIFIED WITH mysql_native_password BY 'password';

FLUSH PRIVILEGES;

SELECT user, authentication_string, plugin, host
FROM mysql.user;
```

Con eso ya podemos probar el acceso desde terminal:

```bash
mysql -u root -p
```

## Instalar Apache, PHP y phpMyAdmin

Una vez que MySQL responde bien, recién tiene sentido montar la capa web.

```bash
sudo apt install apache2
sudo apt install libapache2-mod-php
sudo apt install phpmyadmin php-mbstring php-zip php-gd php-json php-curl
```

Durante la instalación normalmente hay que seleccionar `apache2` y aceptar `dbconfig-common` para que phpMyAdmin quede configurado.

Luego se habilita `mbstring` y se reinicia Apache:

```bash
sudo phpenmod mbstring
sudo systemctl restart apache2
```

## Cuando phpMyAdmin no abre

Uno de los fallos más comunes es que la URL exista pero Apache no esté incluyendo la configuración de phpMyAdmin. En ese caso reviso `apache.conf`:

```bash
sudo vim /etc/apache2/apache.conf
```

Y al final agrego:

```text
Include /etc/phpmyadmin/apache.conf
```

Después de guardar, reinicio el servicio.

## Cuando PHP aparece como texto

Si el navegador muestra código PHP en vez de ejecutar phpMyAdmin, normalmente falta habilitar el módulo correcto o hay conflicto con `mpm_event`.

```bash
sudo a2enmod php8.1

sudo a2dismod mpm_event
sudo systemctl restart apache2

sudo a2enmod mpm_prefork
sudo systemctl restart apache2

sudo a2enmod php8.1
sudo systemctl restart apache2
```

## Recuperar privilegios del usuario root

En escenarios más rotos, una salida de emergencia es trabajar temporalmente con `skip-grant-tables`, recuperar privilegios y luego quitar esa línea.

```bash
sudo vim /etc/mysql/mysql.conf.d/mysqld.cnf
sudo systemctl restart mysql.service
mysql
```

```sql
UPDATE mysql.user
SET Grant_priv = 'Y', Super_priv = 'Y'
WHERE User = 'root';

FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'NewPassword';
```

Después hay que eliminar `skip-grant-tables` y reiniciar otra vez MySQL.

## Cierre

Lo importante aquí no es solo instalar paquetes, sino entender en qué punto se rompe el flujo: autenticación, módulos de Apache o privilegios del usuario root. Cuando el procedimiento está escrito por pasos, resolver el problema es mucho más rápido que empezar de cero.
