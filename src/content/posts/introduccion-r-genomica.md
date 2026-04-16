---
title: "Introducción a R para genómica reproducible"
description: "Una guía práctica para empezar a trabajar con R, scripts y manipulación de datos en contextos de genómica y bioinformática."
date: "2024-10-12"
readTime: "8 min read"
image: "/assets/images/posts/post1.jpg"
---

# Introducción a R para genómica reproducible

R es una de las herramientas que más utilizo para docencia y análisis reproducible en bioinformática. La idea de este material no es presentar a R como un software aislado, sino como un lenguaje que sirve para organizar datos, explorar resultados y construir análisis que luego podamos repetir.

## ¿Por qué empezar con R?

En cursos y talleres suelo trabajar R desde una lógica simple:

- la consola sirve para probar ideas rápidas;
- los scripts permiten guardar el análisis;
- los objetos y funciones ayudan a ordenar el trabajo;
- los paquetes conectan R con problemas reales de genómica y análisis de datos.

Ese enfoque evita memorizar comandos sueltos y ayuda a entender cómo se construye un flujo de trabajo.

## Consola, objetos y scripts

Un buen primer paso es pensar que todo en R gira alrededor de objetos. Creamos objetos, aplicamos funciones y luego reutilizamos resultados.

```r
1 + 1

x <- 5
y <- c("A", "C", "G", "T")

matriz <- matrix(0, 3, 5)
datos <- data.frame(muestra = c("m1", "m2", "m3"), cobertura = c(12, 18, 21))

mean(datos$cobertura)
```

Cuando un análisis empieza a crecer, conviene moverlo a un script para que quede documentado y pueda repetirse.

```r
source("funciones_auxiliares.R")
resultado <- resumen_cobertura(datos)
print(resultado)
```

## Manipulación básica de datos

En materiales de enseñanza me interesa que la transición desde lo básico hacia lo aplicado sea muy directa. Por eso, `dplyr` suele aparecer temprano: permite filtrar, seleccionar y resumir sin romper el flujo de lectura.

```r
library(dplyr)

nuevos_datos <- datos %>%
  mutate(cobertura_doble = cobertura * 2) %>%
  filter(cobertura >= 15) %>%
  arrange(desc(cobertura))
```

Este tipo de operaciones es útil para limpiar tablas de variantes, metadatos de muestras o resúmenes de alineamiento.

## Un gráfico simple para revisar resultados

La visualización no debería llegar al final del análisis. En genómica y transcriptómica, un gráfico sencillo permite detectar problemas temprano.

```r
library(ggplot2)

ggplot(datos, aes(x = muestra, y = cobertura)) +
  geom_col(fill = "steelblue") +
  labs(
    title = "Cobertura por muestra",
    x = "Muestra",
    y = "Cobertura"
  ) +
  theme_minimal()
```

Con esa lógica, R deja de ser solo un lenguaje de programación y se convierte en una libreta de laboratorio reproducible.

## Qué me interesa de este enfoque

Lo que más valoro en este tipo de materiales es que el código esté explicado paso a paso, que los bloques sean cortos y que cada ejemplo tenga un propósito concreto. En docencia, eso ayuda mucho más que un texto cargado de teoría.

## Cierre

Si estás empezando en bioinformática, mi recomendación es simple: usa la consola para explorar, guarda todo en scripts y escribe código que puedas volver a entender una semana después. Esa práctica termina siendo más importante que cualquier comando aislado.
